#!/usr/bin/env python3
"""Read TestFlight feedback + beta review state for Inn Charge (CI only).

Read-only. Prints screenshot/crash feedback submissions (date, tester,
build, device, comment, screenshot URLs) and build 9's external beta
state. Downloads feedback screenshots into feedback-screenshots/ for
the workflow to upload as an artifact. Never prints key material.
"""

import json
import os
import pathlib
import urllib.parse
import urllib.request

from asc_prepare import Asc, BUNDLE_ID, error_text, make_jwt

APP_ID = os.environ.get("APP_ID", "6852235761")
EXPECTED_BUILD = os.environ.get("EXPECTED_BUILD", "9").strip()
OUT_DIR = pathlib.Path("feedback-screenshots")


def attrs(resource):
    return resource.get("attributes") or {}


def rel_id(resource, name):
    rel = ((resource.get("relationships") or {}).get(name) or {})
    return (rel.get("data") or {}).get("id")


def download(url, dest):
    try:
        req = urllib.request.Request(url)
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
        print("Downloaded screenshot %s (%d bytes)" % (dest, len(data)))
        return True
    except Exception as err:  # noqa: BLE001 - report and continue
        print("Screenshot download failed for %s: %s" % (dest, err))
        return False


def show_feedback(asc, label, path):
    status, payload = asc.call("GET", path)
    print("GET %s -> %s" % (path, status))
    if status != 200:
        print("%s lookup failed: %s" % (label, error_text(status, payload)))
        return 0
    items = payload.get("data") or []
    included = {}
    for inc in payload.get("included") or []:
        included[(inc.get("type"), inc.get("id"))] = inc
    print("%s: %d item(s)" % (label, len(items)))
    for item in items:
        a = attrs(item)
        print("--- %s id=%s" % (label, item.get("id")))
        for key in ("createdDate", "comment", "deviceModel", "osVersion",
                    "locale", "appPlatform", "deviceFamily",
                    "connectionType", "batteryPercentage", "diskBytesAvailable",
                    "architecture", "crashLog", "email"):
            if a.get(key) is not None:
                print("%s: %s" % (key, a.get(key)))
        # Any other scalar attributes, so nothing is hidden.
        for key, value in sorted(a.items()):
            if key not in ("createdDate", "comment", "screenshots") \
                    and isinstance(value, (str, int, float, bool)):
                print("attr %s: %s" % (key, value))
        tester = included.get(("betaTesters", rel_id(item, "tester")))
        if tester:
            ta = attrs(tester)
            print("tester: %s %s <%s>" % (ta.get("firstName"),
                                          ta.get("lastName"),
                                          ta.get("email")))
        build = included.get(("builds", rel_id(item, "build")))
        if build:
            ba = attrs(build)
            print("build: %s processingState=%s uploaded=%s"
                  % (ba.get("version"), ba.get("processingState"),
                     ba.get("uploadedDate")))
        for idx, shot in enumerate(a.get("screenshots") or []):
            url = shot.get("url")
            print("screenshot %d: %sx%s expires=%s url=%s"
                  % (idx, shot.get("width"), shot.get("height"),
                     shot.get("expirationDate"), url))
            if url:
                ext = ".png"
                dest = OUT_DIR / ("%s-%s-%d%s" % (label, item.get("id"),
                                                  idx, ext))
                download(url, dest)
    return len(items)


def main():
    asc = Asc(make_jwt(os.environ["ASC_KEY_ID"],
                       os.environ["ASC_ISSUER_ID"],
                       os.environ["ASC_KEY_PATH"]))

    query = urllib.parse.urlencode({"filter[bundleId]": BUNDLE_ID})
    status, payload = asc.call("GET", "/apps?" + query)
    print("GET /apps?filter[bundleId] -> %s" % status)
    if status == 200 and payload.get("data"):
        app = payload["data"][0]
        print("App: %s (Apple ID %s)" % (attrs(app).get("name"),
                                         app.get("id")))
    else:
        print("App lookup failed: " + error_text(status, payload))

    # Collection GET is forbidden for these resources; they are read
    # through the app relationship (and, as a fallback, per build).
    q = urllib.parse.urlencode({"include": "tester,build", "limit": "50",
                                "sort": "-createdDate"})
    total = 0
    for label, resource in (
            ("screenshot-feedback", "betaFeedbackScreenshotSubmissions"),
            ("crash-feedback", "betaFeedbackCrashSubmissions")):
        total += show_feedback(
            asc, label, "/apps/%s/%s?%s" % (APP_ID, resource, q))

    # Build + beta review state.
    q = urllib.parse.urlencode({
        "filter[app]": APP_ID, "sort": "-uploadedDate", "limit": "10",
        "include": "preReleaseVersion",
    })
    status, payload = asc.call("GET", "/builds?" + q)
    print("GET /builds -> %s" % status)
    if status != 200:
        print("Build list failed: " + error_text(status, payload))
        return 0
    versions = {inc.get("id"): attrs(inc).get("version")
                for inc in payload.get("included") or []
                if inc.get("type") == "preReleaseVersions"}
    for build in payload.get("data") or []:
        a = attrs(build)
        marketing = versions.get(rel_id(build, "preReleaseVersion"), "?")
        print("Build %s (version %s): processingState=%s uploaded=%s "
              "expired=%s id=%s" % (a.get("version"), marketing,
                                    a.get("processingState"),
                                    a.get("uploadedDate"), a.get("expired"),
                                    build.get("id")))
        if total == 0:
            for label, resource in (
                    ("screenshot-feedback",
                     "betaFeedbackScreenshotSubmissions"),
                    ("crash-feedback", "betaFeedbackCrashSubmissions")):
                total += show_feedback(
                    asc, label,
                    "/builds/%s/%s?%s" % (build.get("id"), resource, q))
        if EXPECTED_BUILD and str(a.get("version")) != EXPECTED_BUILD:
            continue
        for name in ("buildBetaDetail", "betaAppReviewSubmission"):
            s2, p2 = asc.call("GET", "/builds/%s/%s" % (build.get("id"),
                                                        name))
            print("GET /builds/%s/%s -> %s" % (build.get("id"), name, s2))
            if s2 == 200 and p2.get("data"):
                print("%s: %s" % (name, json.dumps(attrs(p2["data"]),
                                                   sort_keys=True)))
            else:
                print("%s: %s" % (name, error_text(s2, p2)))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
