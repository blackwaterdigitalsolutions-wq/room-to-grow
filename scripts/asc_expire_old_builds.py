#!/usr/bin/env python3
"""Expire all TestFlight builds except the newest valid one (CI only).

Trevor, Dec 30, 2026: clean up old builds on App Store Connect,
including accidental build 15 (no iCloud), keep the latest.
Lists builds, keeps the newest VALID build, PATCHes expired=true on
every other not-yet-expired build, then re-lists to verify.
Never prints key material. Does not message testers or submit review.
"""

import os
import sys
import urllib.parse

from asc_prepare import Asc, error_text, make_jwt

APP_ID = os.environ.get("APP_ID", "6852235761")
KEEP_BUILD = os.environ.get("KEEP_BUILD", "").strip()


def attrs(resource):
    return resource.get("attributes") or {}


def list_builds(asc):
    q = urllib.parse.urlencode({
        "filter[app]": APP_ID, "sort": "-uploadedDate", "limit": "200",
        "include": "preReleaseVersion",
    })
    status, payload = asc.call("GET", "/builds?" + q)
    print("GET /builds -> %s" % status)
    if status != 200:
        print("Build list failed: " + error_text(status, payload))
        return None
    versions = {}
    for inc in payload.get("included") or []:
        if inc.get("type") == "preReleaseVersions":
            versions[inc.get("id")] = attrs(inc).get("version")
    builds = []
    for build in payload.get("data") or []:
        a = attrs(build)
        rel = ((build.get("relationships") or {}).get("preReleaseVersion")
               or {}).get("data") or {}
        builds.append({
            "id": build.get("id"),
            "version": str(a.get("version")),
            "marketing": versions.get(rel.get("id"), "?"),
            "state": a.get("processingState"),
            "uploaded": a.get("uploadedDate"),
            "expired": bool(a.get("expired")),
        })
    for b in builds:
        print("Build %(version)s (version %(marketing)s): state=%(state)s "
              "uploaded=%(uploaded)s expired=%(expired)s id=%(id)s" % b)
    return builds


def main():
    asc = Asc(make_jwt(os.environ["ASC_KEY_ID"],
                       os.environ["ASC_ISSUER_ID"],
                       os.environ["ASC_KEY_PATH"]))
    builds = list_builds(asc)
    if not builds:
        print("No builds found; nothing to do.")
        return 1
    if KEEP_BUILD:
        keep = [b for b in builds if b["version"] == KEEP_BUILD]
        if not keep:
            print("KEEP_BUILD %s not found; aborting." % KEEP_BUILD)
            return 1
        keep = keep[0]
    else:
        valid = [b for b in builds if b["state"] == "VALID"
                 and not b["expired"]]
        if not valid:
            print("No valid unexpired build to keep; aborting.")
            return 1
        keep = valid[0]
    print("Keeping build %s (version %s, state %s)."
          % (keep["version"], keep["marketing"], keep["state"]))
    failures = 0
    for b in builds:
        if b["id"] == keep["id"] or b["expired"]:
            continue
        status, payload = asc.call("PATCH", "/builds/%s" % b["id"], {
            "data": {"type": "builds", "id": b["id"],
                     "attributes": {"expired": True}}})
        print("PATCH expire build %s -> %s" % (b["version"], status))
        if status not in (200, 204):
            print("  " + error_text(status, payload))
            failures += 1
    print("--- after ---")
    after = list_builds(asc) or []
    remaining = [b for b in after if not b["expired"]]
    print("Unexpired builds remaining: %s"
          % ", ".join(b["version"] for b in remaining))
    if [b["version"] for b in remaining] != [keep["version"]]:
        print("WARNING: remaining set is not exactly the kept build.")
        failures += 1
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
