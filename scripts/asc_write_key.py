#!/usr/bin/env python3
"""Write the App Store Connect .p8 key from the ASC_KEY_P8 secret (CI only).

Accepts the secret in any of the shapes a paste from a phone produces:
  - the full .p8 file (PEM with BEGIN/END PRIVATE KEY lines)
  - just the base64 body between those lines
  - base64 of the whole .p8 file
  - PEM with literal backslash-n instead of newlines
Normalizes to a proper PEM file, validates it with openssl, writes it
chmod 600 to $RUNNER_TEMP/asc/AuthKey_<KEY_ID>.p8 and to the directory
altool searches (~/.appstoreconnect/private_keys). Sets ASC_KEY_PATH in
$GITHUB_ENV. Never prints key material; only the detected format.
"""

import base64
import os
import pathlib
import re
import subprocess
import sys


def to_pem(raw):
    text = raw.strip().replace("\\n", "\n")
    if "BEGIN PRIVATE KEY" in text:
        body = re.sub(r"-----[^-]+-----", "", text)
        return wrap(body), "pem"
    compact = re.sub(r"\s+", "", text)
    padded = compact + "=" * (-len(compact) % 4)
    try:
        decoded = base64.b64decode(padded, validate=False)
    except Exception:
        raise SystemExit("ASC_KEY_P8 is not PEM and not base64; "
                         "re-paste the full .p8 file contents")
    if b"BEGIN PRIVATE KEY" in decoded:
        return to_pem(decoded.decode("utf-8"))[0], "base64-pem"
    # Assume the base64 body of the .p8 (DER key) with header lines lost.
    return wrap(compact), "base64-body"


def wrap(body):
    compact = re.sub(r"[^A-Za-z0-9+/=]", "", body)
    compact = compact.rstrip("=")
    compact += "=" * (-len(compact) % 4)
    lines = [compact[i:i + 64] for i in range(0, len(compact), 64)]
    return ("-----BEGIN PRIVATE KEY-----\n" + "\n".join(lines)
            + "\n-----END PRIVATE KEY-----\n")


def main():
    pem, fmt = to_pem(os.environ["ASC_KEY_P8"])
    key_id = os.environ["ASC_KEY_ID"]
    key_dir = pathlib.Path(os.environ["RUNNER_TEMP"]) / "asc"
    key_dir.mkdir(parents=True, exist_ok=True)
    key_path = key_dir / ("AuthKey_%s.p8" % key_id)
    key_path.write_text(pem, encoding="utf-8")
    key_path.chmod(0o600)

    check = subprocess.run(
        ["openssl", "pkey", "-in", str(key_path), "-noout"],
        capture_output=True)
    if check.returncode != 0:
        raise SystemExit(
            "ASC_KEY_P8 (detected format: %s) is not a valid EC private "
            "key. Re-paste the full .p8 file contents into the secret."
            % fmt)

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
