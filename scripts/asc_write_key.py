#!/usr/bin/env python3
"""Write the App Store Connect .p8 key from the ASC_KEY_P8 secret (CI only).

Accepts the secret in any of the shapes a paste from a phone produces:
full PEM, base64 body only, base64 of the whole file, literal
backslash-n, missing padding, URL-safe base64, double base64, hex, or a
SEC1 EC key body. Each candidate is validated with openssl; the first
valid one is written chmod 600 to $RUNNER_TEMP/asc/AuthKey_<KEY_ID>.p8
and to ~/.appstoreconnect/private_keys (where altool looks). Sets
ASC_KEY_PATH in $GITHUB_ENV.

Never prints key material. On failure it prints only shape diagnostics
(lengths and character classes) so a bad paste can be diagnosed
without seeing the secret.
"""

import base64
import os
import pathlib
import re
import subprocess
import sys
import tempfile


def wrap(body, label="PRIVATE KEY"):
    compact = re.sub(r"[^A-Za-z0-9+/=]", "", body).rstrip("=")
    compact += "=" * (-len(compact) % 4)
    lines = [compact[i:i + 64] for i in range(0, len(compact), 64)]
    return ("-----BEGIN %s-----\n" % label + "\n".join(lines)
            + "\n-----END %s-----\n" % label)


def _apple_template():
    """Fixed DER bytes of an Apple P-256 .p8 (None = key material)."""
    fixed = bytes.fromhex(
        "308193020100301306072a8648ce3d020106082a8648ce3d030107"
        "047930770201010420")
    middle = bytes.fromhex("a00a06082a8648ce3d030107a14403420004")
    template = [None] * 150
    for i, byte in enumerate(fixed):
        template[i] = byte
    start = len(fixed) + 32  # private scalar
    for i, byte in enumerate(middle):
        template[start + i] = byte
    return template


def candidates(raw):
    """Yield (format_name, pem_text) guesses, most likely first."""
    text = raw.strip().replace("\\n", "\n")
    if "BEGIN" in text and "PRIVATE KEY" in text:
        label = "EC PRIVATE KEY" if "EC PRIVATE KEY" in text else "PRIVATE KEY"
        yield "pem", wrap(re.sub(r"-----[^-]+-----", "", text), label)
        return
    compact = re.sub(r"\s+", "", text)
    urlsafe = compact.replace("-", "+").replace("_", "/")
    yield "base64-body", wrap(urlsafe)
    yield "sec1-body", wrap(urlsafe, "EC PRIVATE KEY")
    padded = urlsafe + "=" * (-len(urlsafe) % 4)
    try:
        decoded = base64.b64decode(padded)
    except Exception:
        decoded = b""
    if b"BEGIN" in decoded and b"PRIVATE KEY" in decoded:
        yield "base64-pem", list(candidates(decoded.decode("utf-8", "replace")))[0][1]
    elif decoded:
        # Double base64, or base64 of the DER re-encoded.
        inner = re.sub(r"\s+", "", decoded.decode("ascii", "ignore"))
        if inner and re.fullmatch(r"[A-Za-z0-9+/=_-]+", inner):
            yield "double-base64", wrap(inner.replace("-", "+").replace("_", "/"))
    if decoded:
        # Salvage: extra copied characters around the key body shift or
        # pad the DER. Find an embedded ASN.1 SEQUENCE of plausible
        # length and offer exactly those bytes.
        for offset in range(len(decoded)):
            if decoded[offset] != 0x30 or offset + 2 > len(decoded):
                continue
            first_len = decoded[offset + 1]
            if first_len & 0x80:
                n = first_len & 0x7F
                if n == 0 or n > 2 or offset + 2 + n > len(decoded):
                    continue
                length = int.from_bytes(decoded[offset + 2:offset + 2 + n], "big")
                header = 2 + n
            else:
                length = first_len
                header = 2
            total = header + length
            if 50 < total <= len(decoded) - offset:
                chunk = decoded[offset:offset + total]
                yield ("der-salvage@%d" % offset,
                       wrap(base64.b64encode(chunk).decode()))
    # An Apple .p8 body is exactly 200 base64 chars (150 DER bytes);
    # an openssl-generated one is 184. If the paste is a little
    # longer, extra copied characters are in there somewhere: try
    # deleting one contiguous run to get back to a known length.
    core = urlsafe.rstrip("=")
    for target in (200, 184):
        excess = len(core) - target
        if 0 < excess <= 30:
            for start in range(len(core) - excess + 1):
                yield ("delete-%d@%d" % (excess, start),
                       wrap(core[:start] + core[start + excess:]))
    # One character short of the Apple body: a character was lost in
    # the paste. Try inserting each base64 character at each position,
    # keeping only candidates whose DER matches the fixed ASN.1
    # template of an Apple P-256 key; openssl ec -check then picks
    # the one whose scalar matches the embedded public point.
    if len(core) == 199:
        template = _apple_template()
        alphabet = ("ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                    "abcdefghijklmnopqrstuvwxyz0123456789+/")
        for pos in range(len(core) + 1):
            for char in alphabet:
                candidate = core[:pos] + char + core[pos:]
                try:
                    der = base64.b64decode(candidate)
                except Exception:
                    continue
                if len(der) == 150 and all(
                        t is None or t == der[i]
                        for i, t in enumerate(template)):
                    yield ("insert@%d" % pos, wrap(candidate))
    if re.fullmatch(r"[0-9a-fA-F]+", compact) and len(compact) % 2 == 0:
        der = bytes.fromhex(compact)
        yield "hex", wrap(base64.b64encode(der).decode())


def is_valid(pem):
    with tempfile.NamedTemporaryFile("w", suffix=".p8", delete=False) as fh:
        fh.write(pem)
        path = fh.name
    try:
        proc = subprocess.run(["openssl", "pkey", "-in", path, "-noout"],
                              capture_output=True)
        if proc.returncode != 0:
            return False
        # pkey alone accepts some mangled keys; ec -check verifies the
        # private scalar actually matches the embedded public point.
        check = subprocess.run(
            ["openssl", "ec", "-in", path, "-check", "-noout"],
            capture_output=True)
        return check.returncode == 0
    finally:
        os.unlink(path)


def diagnostics(raw):
    text = raw.strip()
    compact = re.sub(r"\s+", "", text)
    classes = {
        "letters": sum(c.isalpha() for c in compact),
        "digits": sum(c.isdigit() for c in compact),
        "plus": compact.count("+"),
        "slash": compact.count("/"),
        "equals": compact.count("="),
        "dash": compact.count("-"),
        "underscore": compact.count("_"),
        "other": sum(not c.isalnum() and c not in "+/=-_" for c in compact),
    }
    decoded_len = "n/a"
    try:
        padded = compact + "=" * (-len(compact) % 4)
        decoded_len = str(len(base64.b64decode(padded)))
    except Exception:
        pass
    return ("secret shape: %d chars, %d lines, has BEGIN: %s, "
            "char classes %s, base64-decodes to %s bytes. A real .p8 "
            "file is about 257 chars / 6 lines with BEGIN/END PRIVATE "
            "KEY lines; its base64 body alone is 200 chars and "
            "decodes to 150 bytes."
            % (len(text), text.count("\n") + 1,
               "BEGIN" in text, classes, decoded_len))


def main():
    raw = os.environ["ASC_KEY_P8"]
    pem = fmt = None
    for name, candidate in candidates(raw):
        if is_valid(candidate):
            pem, fmt = candidate, name
            break
    if pem is None:
        print("ASC_KEY_P8 is not a valid EC private key in any known "
              "paste shape.")
        print(diagnostics(raw))
        print("Fix: re-paste the FULL .p8 file contents (including the "
              "BEGIN/END PRIVATE KEY lines) into the ASC_KEY_P8 repo "
              "secret. If the file is gone, revoke the key in App Store "
              "Connect and create a new one.")
        return 1

    key_id = os.environ["ASC_KEY_ID"]
    key_dir = pathlib.Path(os.environ["RUNNER_TEMP"]) / "asc"
    key_dir.mkdir(parents=True, exist_ok=True)
    key_path = key_dir / ("AuthKey_%s.p8" % key_id)
    key_path.write_text(pem, encoding="utf-8")
    key_path.chmod(0o600)

    altool_dir = pathlib.Path.home() / ".appstoreconnect" / "private_keys"
    altool_dir.mkdir(parents=True, exist_ok=True)
    altool_key = altool_dir / key_path.name
    altool_key.write_text(pem, encoding="utf-8")
    altool_key.chmod(0o600)

    with open(os.environ["GITHUB_ENV"], "a", encoding="utf-8") as fh:
        fh.write("ASC_KEY_PATH=%s\n" % key_path)
    print("Key file written and validated (format: %s; contents not shown)."
          % fmt)
    return 0


if __name__ == "__main__":
    sys.exit(main())
