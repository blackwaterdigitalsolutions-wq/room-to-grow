#!/usr/bin/env python3
"""Prepare App Store Connect for an Inn Charge TestFlight upload (CI only).

Uses the App Store Connect API key from the environment:
  ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_PATH (path to the .p8 file)

What it does:
  1. Registers the bundle ID com.blackwaterdigitalsolutions.inncharge if
     it is not registered yet. The bundle ID resource carries the team's
     seedId, which is the Apple Team ID xcodebuild needs for signing.
  2. Checks whether an app record exists for that bundle ID.
  3. If none exists, attempts POST /v1/apps. Apple does not allow app
     record creation through the API (403 for every role), so this is
     expected to fail; the exact error is reported and the one manual
     step (create the record in App Store Connect) is spelled out.

Outputs (to $GITHUB_OUTPUT when set, else stdout):
  team_id, app_record (exists|missing), app_id (when it exists)

Never prints key material or tokens.
"""

import base64
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

API = "https://api.appstoreconnect.apple.com/v1"
BUNDLE_ID = "com.blackwaterdigitalsolutions.inncharge"
APP_NAME = "Inn Charge"
SKU = "inn-charge"


def b64url(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def der_to_raw(der):
    """Convert an ECDSA DER signature to the raw r||s form JWT needs."""
    if der[0] != 0x30:
        raise ValueError("not a DER sequence")
    pos = 2
    if der[1] & 0x80:  # long-form length
        pos = 2 + (der[1] & 0x7F)
    parts = []
    for _ in range(2):
        if der[pos] != 0x02:
            raise ValueError("not a DER integer")
        length = der[pos + 1]
        value = der[pos + 2:pos + 2 + length].lstrip(b"\x00")
        parts.append(value.rjust(32, b"\x00"))
        pos += 2 + length
    return parts[0] + parts[1]


def make_jwt(key_id, issuer_id, key_path):
    header = {"alg": "ES256", "kid": key_id, "typ": "JWT"}
    now = int(time.time())
    payload = {
        "iss": issuer_id,
        "iat": now,
        "exp": now + 1200,
        "aud": "appstoreconnect-v1",
    }
    signing_input = (
        b64url(json.dumps(header, separators=(",", ":")).encode())
        + "."
        + b64url(json.dumps(payload, separators=(",", ":")).encode())
    )
    proc = subprocess.run(
        ["openssl", "dgst", "-sha256", "-sign", key_path],
        input=signing_input.encode("ascii"),
        capture_output=True,
    )
    if proc.returncode != 0:
        raise RuntimeError(
            "openssl could not sign with the .p8 key "
            "(is ASC_KEY_P8 the full .p8 file contents?)"
        )
    return signing_input + "." + b64url(der_to_raw(proc.stdout))


class Asc:
    def __init__(self, token):
        self.token = token

    def call(self, method, path, body=None):
        url = API + path
        data = json.dumps(body).encode() if body is not None else None
        req = urllib.request.Request(url, data=data, method=method)
        req.add_header("Authorization", "Bearer " + self.token)
        if data is not None:
            req.add_header("Content-Type", "application/json")
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                return resp.status, json.loads(resp.read().decode() or "{}")
        except urllib.error.HTTPError as err:
            raw = err.read().decode("utf-8", "replace")
            try:
                return err.code, json.loads(raw or "{}")
            except json.JSONDecodeError:
                return err.code, {"raw": raw[:500]}


def error_text(status, payload):
    errors = payload.get("errors") or []
    if errors:
        parts = []
        for e in errors:
            parts.append(
                "%s %s: %s" % (status, e.get("code", ""), e.get("detail", e.get("title", "")))
            )
        return "; ".join(parts)
    return "%s %s" % (status, json.dumps(payload)[:500])


def emit(outputs, summary_lines):
    out_path = os.environ.get("GITHUB_OUTPUT")
    if out_path:
        with open(out_path, "a", encoding="utf-8") as fh:
            for key, value in outputs.items():
                fh.write("%s=%s\n" % (key, value))
    else:
        for key, value in outputs.items():
            print("%s=%s" % (key, value))
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_path:
        with open(summary_path, "a", encoding="utf-8") as fh:
            fh.write("\n".join(summary_lines) + "\n")
    for line in summary_lines:
        print(line)


def main():
    key_id = os.environ["ASC_KEY_ID"]
    issuer_id = os.environ["ASC_ISSUER_ID"]
    key_path = os.environ["ASC_KEY_PATH"]
    asc = Asc(make_jwt(key_id, issuer_id, key_path))

    summary = ["## App Store Connect prepare"]

    # 1. Bundle ID (register if needed). Its seedId is the Team ID.
    query = urllib.parse.urlencode({"filter[identifier]": BUNDLE_ID})
    status, payload = asc.call("GET", "/bundleIds?" + query)
    if status != 200:
        emit({}, summary + ["Bundle ID lookup failed: " + error_text(status, payload)])
        return 1
    found = payload.get("data") or []
    if found:
        bundle = found[0]
        summary.append("Bundle ID %s already registered." % BUNDLE_ID)
    else:
        status, payload = asc.call("POST", "/bundleIds", {
            "data": {
                "type": "bundleIds",
                "attributes": {
                    "name": APP_NAME,
                    "identifier": BUNDLE_ID,
                    "platform": "IOS",
                },
            }
        })
        if status not in (200, 201):
            emit({}, summary + [
                "Bundle ID registration failed: " + error_text(status, payload),
                "The API key role may not allow provisioning changes "
                "(Admin can; App Manager can register bundle IDs; "
                "Developer cannot).",
            ])
            return 1
        bundle = payload["data"]
        summary.append("Bundle ID %s registered." % BUNDLE_ID)

    team_id = (bundle.get("attributes") or {}).get("seedId", "")
    if team_id:
        summary.append("Team ID discovered from bundle ID seedId: %s" % team_id)
    else:
        summary.append("WARNING: bundle ID carried no seedId; Team ID unknown.")

    # 2. App record.
    query = urllib.parse.urlencode({"filter[bundleId]": BUNDLE_ID})
    status, payload = asc.call("GET", "/apps?" + query)
    if status != 200:
        emit({"team_id": team_id}, summary + [
            "App lookup failed: " + error_text(status, payload)])
        return 1
    apps = payload.get("data") or []
    if apps:
        app = apps[0]
        attrs = app.get("attributes") or {}
        summary.append(
            "App record exists: %s (Apple ID %s, SKU %s)."
            % (attrs.get("name"), app.get("id"), attrs.get("sku")))
        emit({"team_id": team_id, "app_record": "exists",
              "app_id": app.get("id", "")}, summary)
        return 0

    # 3. No record: attempt creation so the exact Apple error is on record.
    status, payload = asc.call("POST", "/apps", {
        "data": {
            "type": "apps",
            "attributes": {
                "name": APP_NAME,
                "primaryLocale": "en-US",
                "sku": SKU,
            },
            "relationships": {
                "bundleId": {"data": {"type": "bundleIds", "id": bundle["id"]}}
            },
        }
    })
    if status in (200, 201):
        app = payload["data"]
        summary.append("App record created: %s (Apple ID %s)."
                       % (APP_NAME, app.get("id")))
        emit({"team_id": team_id, "app_record": "exists",
              "app_id": app.get("id", "")}, summary)
        return 0

    summary.append(
        "No app record for %s, and the API refused to create one: %s"
        % (BUNDLE_ID, error_text(status, payload)))
    summary.append(
        "Apple does not allow creating app records through the API. "
        "One manual step in App Store Connect (appstoreconnect.apple.com "
        "-> Apps -> + -> New App): platform iOS, name \"%s\", primary "
        "language English (U.S.), bundle ID %s, SKU %s. If the name is "
        "taken, stop and decide a new name - do not silently rename. "
        "The signed IPA is still built and saved as a workflow artifact; "
        "the TestFlight upload will fail until the record exists."
        % (APP_NAME, BUNDLE_ID, SKU))
    emit({"team_id": team_id, "app_record": "missing", "app_id": ""}, summary)
    return 0


if __name__ == "__main__":
    sys.exit(main())
