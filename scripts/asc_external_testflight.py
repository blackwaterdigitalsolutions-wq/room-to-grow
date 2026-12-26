#!/usr/bin/env python3
"""Set up external TestFlight testing for Inn Charge (CI only, issue #10).

Uses the App Store Connect API key from the environment:
  ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_PATH (path to the .p8 file,
  written by scripts/asc_write_key.py, which also repairs the stored
  secret's lost character).

What it does, idempotently:
  1. Finds the app by bundle ID and the newest build; waits (up to
     WAIT_MINUTES, default 25) for that build to finish processing
     (processingState=VALID).
  2. Finds or creates the external beta group "Upwork Testers",
     enables its public link with a 25-tester limit, and assigns the
     build to the group. Hired testers join by link; no email invites.
  3. Sets beta app info (en-US): description, feedback email,
     marketing URL, privacy policy URL.
  4. Sets the beta review contact (name and email from the
     environment; phone only when REVIEW_PHONE is provided - never
     invented) and the build's "What to Test" notes.
  5. Submits the build for Beta App Review unless a submission for
     it already exists.

Exit 0: group, public link, build assignment, beta info, and review
submission all in place. Exit 2: everything possible was done but
Apple refused a step (the log says exactly which; e.g. a review
contact phone number is required and none was provided). Exit 1:
hard failure before the group/link existed.

Never prints key material or tokens. The public link is printed on
purpose: it is meant to be shared with hired testers.
"""

import os
import sys
import time
import urllib.parse

from asc_prepare import Asc, BUNDLE_ID, error_text, make_jwt

GROUP_NAME = os.environ.get("GROUP_NAME", "Upwork Testers")
PUBLIC_LINK_LIMIT = int(os.environ.get("PUBLIC_LINK_LIMIT", "25"))
WAIT_MINUTES = int(os.environ.get("WAIT_MINUTES", "25"))
EXPECTED_BUILD = os.environ.get("EXPECTED_BUILD", "").strip()
FEEDBACK_EMAIL = os.environ.get(
    "FEEDBACK_EMAIL", "blackwaterdigitalsolutions@gmail.com")
CONTACT_FIRST = os.environ.get("CONTACT_FIRST", "Trevor")
CONTACT_LAST = os.environ.get("CONTACT_LAST", "Phillips")
CONTACT_EMAIL = os.environ.get("CONTACT_EMAIL", FEEDBACK_EMAIL)
CONTACT_PHONE = os.environ.get("REVIEW_PHONE", "").strip()
MARKETING_URL = "https://room-to-grow.blackwaterdigitalsolutions.workers.dev/"
PRIVACY_URL = ("https://room-to-grow.blackwaterdigitalsolutions"
               ".workers.dev/privacy")

DESCRIPTION = (
    "Inn Charge is a hotel tycoon game. You start with one worn-out "
    "motel and grow it into a hotel empire across fifteen cities: "
    "set room rates, refresh and upgrade rooms, hire staff, borrow "
    "from the bank, buy more hotels, and deal with rivals, city hall, "
    "and the local newspaper. No account, no ads, no purchases. "
    "Saved games stay on the device, with an optional sync code to "
    "move a game between devices.\n\n"
    "What to test: start a new game, play at least 20 in-game weeks, "
    "follow the goal card, refresh your rooms, try to buy a second "
    "hotel, visit other cities, and check the game is still there "
    "after closing and reopening the app. Send feedback with a "
    "screenshot of anything broken, confusing, or slow."
)

WHATS_NEW = (
    "First external test build. Please start a new game and play at "
    "least 20 in-game weeks: follow the goal card, refresh your "
    "motel's rooms, try to buy a second hotel, visit at least two "
    "other cities, and close and reopen the app to check your save. "
    "Report anything broken, confusing, laggy, or boring, with "
    "screenshots."
)

REVIEW_NOTES = (
    "Inn Charge is a single-player hotel tycoon game. No account or "
    "sign-in is needed or offered; the game starts immediately. "
    "There are no in-app purchases, ads, or subscriptions. Saved "
    "games are stored on the device; an optional sync code (menu -> "
    "Sync between devices) copies a save between the player's own "
    "devices. All content is fictional; no real brands or people."
)

summary = ["## External TestFlight setup"]
problems = []


def log(line):
    summary.append(line)
    print(line, flush=True)


def problem(line):
    problems.append(line)
    log("PROBLEM: " + line)


def finish(code):
    path = os.environ.get("GITHUB_STEP_SUMMARY")
    if path:
        with open(path, "a", encoding="utf-8") as fh:
            fh.write("\n".join(summary) + "\n")
    return code


def attrs(resource):
    return resource.get("attributes") or {}


def find_app(asc):
    query = urllib.parse.urlencode({"filter[bundleId]": BUNDLE_ID})
    status, payload = asc.call("GET", "/apps?" + query)
    log("GET /apps?filter[bundleId] -> %s" % status)
    if status != 200 or not (payload.get("data") or []):
        log("App lookup failed: " + error_text(status, payload))
        return None
    app = payload["data"][0]
    log("App: %s (Apple ID %s)." % (attrs(app).get("name"), app.get("id")))
    return app


def newest_build(asc, app_id):
    query = urllib.parse.urlencode({
        "filter[app]": app_id,
        "sort": "-uploadedDate",
        "limit": "5",
        "include": "preReleaseVersion",
    })
    status, payload = asc.call("GET", "/builds?" + query)
    if status != 200:
        log("Build list failed: " + error_text(status, payload))
        return None
    builds = payload.get("data") or []
    if not builds:
        log("No builds uploaded yet.")
        return None
    versions = {}
    for inc in payload.get("included") or []:
        if inc.get("type") == "preReleaseVersions":
            versions[inc.get("id")] = attrs(inc).get("version")
    for build in builds:
        rel = ((build.get("relationships") or {})
               .get("preReleaseVersion") or {}).get("data") or {}
        build["_marketing"] = versions.get(rel.get("id"), "?")
        a = attrs(build)
        log("Build %s (version %s): processingState=%s uploaded=%s "
            "expired=%s id=%s"
            % (a.get("version"), build["_marketing"],
               a.get("processingState"), a.get("uploadedDate"),
               a.get("expired"), build.get("id")))
    return builds[0]


def wait_for_valid(asc, app_id, build):
    deadline = time.time() + WAIT_MINUTES * 60
    while (EXPECTED_BUILD
           and str(attrs(build).get("version")) != EXPECTED_BUILD) or \
            attrs(build).get("processingState") not in ("VALID", "FAILED",
                                                        "INVALID"):
        if time.time() > deadline:
            problem("Build %s (expected %s) still processingState=%s "
                    "after %d minutes; re-run this workflow once the "
                    "expected build is VALID. Not submitting the "
                    "wrong build for review."
                    % (attrs(build).get("version"), EXPECTED_BUILD or "?",
                       attrs(build).get("processingState"), WAIT_MINUTES))
            return build
        log("Waiting for build processing (state=%s)..."
            % attrs(build).get("processingState"))
        time.sleep(30)
        fresh = newest_build(asc, app_id)
        if fresh is None:
            return build
        build = fresh
    state = attrs(build).get("processingState")
    log("Newest build processingState=%s." % state)
    if state != "VALID":
        problem("Newest build processingState=%s, not VALID." % state)
    return build


def ensure_group(asc, app_id):
    query = urllib.parse.urlencode({"filter[app]": app_id, "limit": "200"})
    status, payload = asc.call("GET", "/betaGroups?" + query)
    log("GET /betaGroups?filter[app] -> %s" % status)
    if status != 200:
        log("Beta group list failed: " + error_text(status, payload))
        return None
    for group in payload.get("data") or []:
        a = attrs(group)
        log("Group '%s' id=%s internal=%s publicLinkEnabled=%s "
            "publicLink=%s"
            % (a.get("name"), group.get("id"), a.get("isInternalGroup"),
               a.get("publicLinkEnabled"), a.get("publicLink")))
        if a.get("name") == GROUP_NAME and not a.get("isInternalGroup"):
            return group
    status, payload = asc.call("POST", "/betaGroups", {
        "data": {
            "type": "betaGroups",
            "attributes": {"name": GROUP_NAME, "isInternalGroup": False},
            "relationships": {
                "app": {"data": {"type": "apps", "id": app_id}}
            },
        }
    })
    log("POST /betaGroups (%s, external) -> %s" % (GROUP_NAME, status))
    if status not in (200, 201):
        log("Group creation failed: " + error_text(status, payload))
        return None
    return payload["data"]


def enable_public_link(asc, group):
    status, payload = asc.call("PATCH", "/betaGroups/%s" % group["id"], {
        "data": {
            "type": "betaGroups",
            "id": group["id"],
            "attributes": {
                "publicLinkEnabled": True,
                "publicLinkLimitEnabled": True,
                "publicLinkLimit": PUBLIC_LINK_LIMIT,
                "feedbackEnabled": True,
            },
        }
    })
    log("PATCH /betaGroups/%s (public link on, limit %d) -> %s"
        % (group["id"], PUBLIC_LINK_LIMIT, status))
    if status != 200:
        problem("Enabling the public link was refused: "
                + error_text(status, payload))
        return group
    group = payload["data"]
    a = attrs(group)
    log("Public link enabled=%s limit=%s link=%s"
        % (a.get("publicLinkEnabled"), a.get("publicLinkLimit"),
           a.get("publicLink")))
    if a.get("publicLink"):
        log("PUBLIC_LINK=%s" % a["publicLink"])
    else:
        problem("Public link enabled but Apple returned no link yet; "
                "re-run to read it back.")
    return group


def assign_build(asc, group, build):
    status, payload = asc.call(
        "POST", "/betaGroups/%s/relationships/builds" % group["id"],
        {"data": [{"type": "builds", "id": build["id"]}]})
    log("POST /betaGroups/%s/relationships/builds -> %s"
        % (group["id"], status))
    if status in (200, 201, 204):
        log("Build %s assigned to group '%s'."
            % (attrs(build).get("version"), GROUP_NAME))
        return True
    log("Build assignment refused: " + error_text(status, payload))
    status, payload = asc.call(
        "GET", "/betaGroups/%s/relationships/builds?limit=200" % group["id"])
    if status == 200:
        ids = [d.get("id") for d in payload.get("data") or []]
        if build["id"] in ids:
            log("Build already assigned to the group (verified).")
            return True
    problem("Build is not assigned to the external group.")
    return False


def ensure_beta_localization(asc, app_id):
    status, payload = asc.call(
        "GET", "/apps/%s/betaAppLocalizations?limit=200" % app_id)
    log("GET /apps/%s/betaAppLocalizations -> %s" % (app_id, status))
    existing = None
    if status == 200:
        for loc in payload.get("data") or []:
            log("Beta localization locale=%s id=%s"
                % (attrs(loc).get("locale"), loc.get("id")))
            if attrs(loc).get("locale") == "en-US":
                existing = loc
    attributes = {
        "description": DESCRIPTION,
        "feedbackEmail": FEEDBACK_EMAIL,
        "marketingUrl": MARKETING_URL,
        "privacyPolicyUrl": PRIVACY_URL,
    }
    if existing is not None:
        status, payload = asc.call(
            "PATCH", "/betaAppLocalizations/%s" % existing["id"],
            {"data": {"type": "betaAppLocalizations",
                      "id": existing["id"],
                      "attributes": attributes}})
        log("PATCH /betaAppLocalizations/%s -> %s" % (existing["id"],
                                                      status))
    else:
        attributes["locale"] = "en-US"
        status, payload = asc.call("POST", "/betaAppLocalizations", {
            "data": {
                "type": "betaAppLocalizations",
                "attributes": attributes,
                "relationships": {
                    "app": {"data": {"type": "apps", "id": app_id}}
                },
            }
        })
        log("POST /betaAppLocalizations (en-US) -> %s" % status)
    if status not in (200, 201):
        problem("Beta app info (description/feedback email/URLs) was "
                "refused: " + error_text(status, payload))
        return False
    log("Beta app info set: description, feedbackEmail=%s, "
        "marketingUrl=%s, privacyPolicyUrl=%s"
        % (FEEDBACK_EMAIL, MARKETING_URL, PRIVACY_URL))
    return True


def ensure_review_detail(asc, app_id):
    status, payload = asc.call(
        "GET", "/apps/%s/betaAppReviewDetail" % app_id)
    log("GET /apps/%s/betaAppReviewDetail -> %s" % (app_id, status))
    if status != 200 or not payload.get("data"):
        problem("Beta review detail lookup failed: "
                + error_text(status, payload))
        return False
    detail = payload["data"]
    a = attrs(detail)
    log("Review detail id=%s contact=%s %s <%s> phone set=%s "
        "demoAccountRequired=%s"
        % (detail.get("id"), a.get("contactFirstName"),
           a.get("contactLastName"), a.get("contactEmail"),
           bool(a.get("contactPhone")), a.get("demoAccountRequired")))
    attributes = {
        "contactFirstName": CONTACT_FIRST,
        "contactLastName": CONTACT_LAST,
        "contactEmail": CONTACT_EMAIL,
        "demoAccountRequired": False,
        "notes": REVIEW_NOTES,
    }
    if CONTACT_PHONE:
        attributes["contactPhone"] = CONTACT_PHONE
    status, payload = asc.call(
        "PATCH", "/betaAppReviewDetails/%s" % detail["id"],
        {"data": {"type": "betaAppReviewDetails", "id": detail["id"],
                  "attributes": attributes}})
    log("PATCH /betaAppReviewDetails/%s (phone provided=%s) -> %s"
        % (detail["id"], bool(CONTACT_PHONE), status))
    if status != 200:
        problem("Beta review contact update was refused: "
                + error_text(status, payload))
        return False
    if not CONTACT_PHONE and not a.get("contactPhone"):
        log("NOTE: no review contact phone on file and none provided. "
            "If Apple requires one at submission, the submission step "
            "below will say so.")
    return True


def ensure_whats_new(asc, build):
    status, payload = asc.call(
        "GET", "/builds/%s/betaBuildLocalizations?limit=200" % build["id"])
    log("GET /builds/%s/betaBuildLocalizations -> %s"
        % (build["id"], status))
    existing = None
    if status == 200:
        for loc in payload.get("data") or []:
            if attrs(loc).get("locale") == "en-US":
                existing = loc
    if existing is not None:
        status, payload = asc.call(
            "PATCH", "/betaBuildLocalizations/%s" % existing["id"],
            {"data": {"type": "betaBuildLocalizations",
                      "id": existing["id"],
                      "attributes": {"whatsNew": WHATS_NEW}}})
        log("PATCH /betaBuildLocalizations/%s (whatsNew) -> %s"
            % (existing["id"], status))
    else:
        status, payload = asc.call("POST", "/betaBuildLocalizations", {
            "data": {
                "type": "betaBuildLocalizations",
                "attributes": {"locale": "en-US", "whatsNew": WHATS_NEW},
                "relationships": {
                    "build": {"data": {"type": "builds", "id": build["id"]}}
                },
            }
        })
        log("POST /betaBuildLocalizations (en-US whatsNew) -> %s" % status)
    if status not in (200, 201):
        problem("Setting 'What to Test' was refused: "
                + error_text(status, payload))
        return False
    # autoNotify lives on buildBetaDetails.
    status, payload = asc.call(
        "GET", "/builds/%s/buildBetaDetail" % build["id"])
    if status == 200 and payload.get("data"):
        detail = payload["data"]
        a = attrs(detail)
        log("Build beta detail internalBuildState=%s "
            "externalBuildState=%s"
            % (a.get("internalBuildState"), a.get("externalBuildState")))
        status, payload = asc.call(
            "PATCH", "/buildBetaDetails/%s" % detail["id"],
            {"data": {"type": "buildBetaDetails", "id": detail["id"],
                      "attributes": {"autoNotifyEnabled": True}}})
        log("PATCH /buildBetaDetails/%s (autoNotify) -> %s"
            % (detail["id"], status))
    return True


def ensure_export_compliance(asc, build):
    if attrs(build).get("usesNonExemptEncryption") is not None:
        log("Export compliance already declared: "
            "usesNonExemptEncryption=%s"
            % attrs(build).get("usesNonExemptEncryption"))
        return True
    status, payload = asc.call("PATCH", "/builds/%s" % build["id"], {
        "data": {"type": "builds", "id": build["id"],
                  "attributes": {"usesNonExemptEncryption": False}}})
    log("PATCH /builds/%s (usesNonExemptEncryption=false) -> %s"
        % (build["id"], status))
    if status != 200:
        problem("Export compliance declaration was refused: "
                + error_text(status, payload))
        return False
    return True


def submit_for_review(asc, build):
    status, payload = asc.call(
        "GET", "/builds/%s/betaAppReviewSubmission" % build["id"])
    log("GET /builds/%s/betaAppReviewSubmission -> %s"
        % (build["id"], status))
    if status == 200 and payload.get("data"):
        state = attrs(payload["data"]).get("betaReviewState")
        log("Existing Beta App Review submission state=%s." % state)
        if state in ("WAITING_FOR_REVIEW", "IN_REVIEW", "APPROVED"):
            log("Already submitted; nothing to do.")
            return True
    status, payload = asc.call("POST", "/betaAppReviewSubmissions", {
        "data": {
            "type": "betaAppReviewSubmissions",
            "relationships": {
                "build": {"data": {"type": "builds", "id": build["id"]}}
            },
        }
    })
    log("POST /betaAppReviewSubmissions -> %s" % status)
    if status in (200, 201):
        state = attrs(payload.get("data") or {}).get("betaReviewState")
        log("Submitted for Beta App Review; state=%s." % state)
        return True
    problem("Beta App Review submission was refused: "
            + error_text(status, payload))
    return False


def main():
    asc = Asc(make_jwt(os.environ["ASC_KEY_ID"],
                       os.environ["ASC_ISSUER_ID"],
                       os.environ["ASC_KEY_PATH"]))
    app = find_app(asc)
    if app is None:
        return finish(1)
    build = newest_build(asc, app["id"])
    if build is None:
        return finish(1)
    build = wait_for_valid(asc, app["id"], build)
    log("BUILD=%s (version %s) processingState=%s"
        % (attrs(build).get("version"), build.get("_marketing"),
           attrs(build).get("processingState")))

    group = ensure_group(asc, app["id"])
    if group is None:
        return finish(1)
    group = enable_public_link(asc, group)
    assigned = assign_build(asc, group, build)
    ensure_beta_localization(asc, app["id"])
    ensure_review_detail(asc, app["id"])
    ensure_whats_new(asc, build)
    ensure_export_compliance(asc, build)
    if EXPECTED_BUILD and str(attrs(build).get("version")) != EXPECTED_BUILD:
        problem("Newest visible build is %s, expected %s; not "
                "submitting the wrong build for Beta App Review."
                % (attrs(build).get("version"), EXPECTED_BUILD))
        submitted = False
    else:
        submitted = submit_for_review(asc, build)

    link = attrs(group).get("publicLink")
    log("RESULT: external group '%s' id=%s, public link %s "
        "(limit %d), build %s assigned=%s, beta review submitted=%s, "
        "problems=%d."
        % (GROUP_NAME, group["id"], link or "NOT AVAILABLE",
           PUBLIC_LINK_LIMIT, attrs(build).get("version"), assigned,
           submitted, len(problems)))
    for item in problems:
        log("  - " + item)
    if problems or not assigned or not submitted or not link:
        return finish(2)
    return finish(0)


if __name__ == "__main__":
    sys.exit(main())
