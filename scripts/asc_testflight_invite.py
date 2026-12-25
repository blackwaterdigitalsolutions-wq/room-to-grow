#!/usr/bin/env python3
"""Get Trevor a TestFlight invite for Inn Charge (CI only, issue #10).

Uses the App Store Connect API key from the environment:
  ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_PATH (path to the .p8 file,
  written by scripts/asc_write_key.py, which also repairs the stored
  secret's lost character).

What it does, idempotently:
  1. Finds the app by bundle ID and lists its builds; picks the newest
     VALID build (else the newest build) and reports processingState.
  2. Finds or creates an internal beta group (isInternalGroup=true,
     hasAccessToAllBuilds=true so future uploads reach testers with no
     extra step).
  3. Checks GET /v1/users for Trevor (internal testers must be App
     Store Connect users) and adds him to the group with
     POST /v1/betaTesters. If the internal path is refused, falls back
     to an external group (first build then needs Beta App Review).
  4. Assigns the build to the group when the group does not already
     have access to all builds, and verifies membership afterwards.
  5. If the tester is not yet ACCEPTED/INSTALLED, sends a beta tester
     invitation so the invite email definitely goes out.

Only Trevor is ever emailed. Never prints key material or tokens.
Exit 0 only when Trevor is in a group that can install the build
(or, external fallback, will once Beta App Review passes).
"""

import os
import sys
import urllib.parse

from asc_prepare import Asc, BUNDLE_ID, error_text, make_jwt

TESTER_EMAIL = os.environ.get("TESTER_EMAIL", "").strip()
if not TESTER_EMAIL:
    sys.exit("Add a repo secret named TESTER_EMAIL with the address to invite. "
             "This repo is public, so addresses never go in the code.")
TESTER_FIRST = os.environ.get("TESTER_FIRST", "Trevor")
TESTER_LAST = os.environ.get("TESTER_LAST", "Phillips")
INTERNAL_GROUP_NAME = "Internal Testers"
EXTERNAL_GROUP_NAME = "External Testers"

summary = ["## TestFlight invite"]


def log(line):
    summary.append(line)
    print(line, flush=True)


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
    if status != 200:
        log("App lookup failed: " + error_text(status, payload))
        return None
    apps = payload.get("data") or []
    if not apps:
        log("No app record for %s." % BUNDLE_ID)
        return None
    app = apps[0]
    log("App: %s (Apple ID %s, SKU %s)."
        % (attrs(app).get("name"), app.get("id"), attrs(app).get("sku")))
    return app


def find_build(asc, app_id):
    query = urllib.parse.urlencode({
        "filter[app]": app_id,
        "sort": "-uploadedDate",
        "limit": "10",
        "include": "preReleaseVersion",
    })
    status, payload = asc.call("GET", "/builds?" + query)
    log("GET /builds?filter[app] -> %s" % status)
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
    for build in builds:
        if attrs(build).get("processingState") == "VALID" \
                and not attrs(build).get("expired"):
            return build
    log("No VALID build yet; using the newest build.")
    return builds[0]


def check_user(asc):
    status, payload = asc.call("GET", "/users?limit=200")
    log("GET /users -> %s" % status)
    if status != 200:
        log("User list failed (continuing): " + error_text(status, payload))
        return None
    for user in payload.get("data") or []:
        a = attrs(user)
        if (a.get("username") or "").lower() == TESTER_EMAIL.lower():
            log("App Store Connect user found: %s %s <%s> roles=%s id=%s"
                % (a.get("firstName"), a.get("lastName"), a.get("username"),
                   a.get("roles"), user.get("id")))
            return user
    log("No App Store Connect user with username %s in the user list "
        "(internal testing needs one; the betaTester create will say "
        "for sure)." % TESTER_EMAIL)
    return None


def list_groups(asc, app_id):
    query = urllib.parse.urlencode({"filter[app]": app_id, "limit": "200"})
    status, payload = asc.call("GET", "/betaGroups?" + query)
    log("GET /betaGroups?filter[app] -> %s" % status)
    if status != 200:
        log("Beta group list failed: " + error_text(status, payload))
        return None
    groups = payload.get("data") or []
    for group in groups:
        a = attrs(group)
        log("Group '%s' id=%s internal=%s hasAccessToAllBuilds=%s"
            % (a.get("name"), group.get("id"), a.get("isInternalGroup"),
               a.get("hasAccessToAllBuilds")))
    return groups


def create_group(asc, app_id, name, internal):
    attributes = {"name": name, "isInternalGroup": internal}
    if internal:
        # Writable on POST, not on PATCH. All-builds access means every
        # future VALID upload reaches the group with no assignment step.
        attributes["hasAccessToAllBuilds"] = True
    status, payload = asc.call("POST", "/betaGroups", {
        "data": {
            "type": "betaGroups",
            "attributes": attributes,
            "relationships": {
                "app": {"data": {"type": "apps", "id": app_id}}
            },
        }
    })
    log("POST /betaGroups (%s, internal=%s) -> %s" % (name, internal, status))
    if status not in (200, 201):
        log("Group creation failed: " + error_text(status, payload))
        return None
    group = payload["data"]
    a = attrs(group)
    log("Group created: '%s' id=%s internal=%s hasAccessToAllBuilds=%s"
        % (a.get("name"), group.get("id"), a.get("isInternalGroup"),
           a.get("hasAccessToAllBuilds")))
    return group


def group_testers(asc, group_id):
    status, payload = asc.call(
        "GET", "/betaGroups/%s/betaTesters?limit=200" % group_id)
    log("GET /betaGroups/%s/betaTesters -> %s" % (group_id, status))
    if status != 200:
        log("Group tester list failed: " + error_text(status, payload))
        return None
    return payload.get("data") or []


def find_in_group(asc, group_id):
    testers = group_testers(asc, group_id)
    if testers is None:
        return None
    for tester in testers:
        a = attrs(tester)
        log("  tester %s <%s> state=%s id=%s"
            % (a.get("firstName"), a.get("email"), a.get("state"),
               tester.get("id")))
        if (a.get("email") or "").lower() == TESTER_EMAIL.lower():
            return tester
    return None


def add_tester(asc, group):
    """POST /betaTesters with the group relationship. Returns tester or None."""
    status, payload = asc.call("POST", "/betaTesters", {
        "data": {
            "type": "betaTesters",
            "attributes": {
                "email": TESTER_EMAIL,
                "firstName": TESTER_FIRST,
                "lastName": TESTER_LAST,
            },
            "relationships": {
                "betaGroups": {
                    "data": [{"type": "betaGroups", "id": group["id"]}]
                }
            },
        }
    })
    log("POST /betaTesters (group %s) -> %s" % (group["id"], status))
    if status in (200, 201):
        tester = payload["data"]
        a = attrs(tester)
        log("Tester added: %s %s <%s> state=%s id=%s"
            % (a.get("firstName"), a.get("lastName"), a.get("email"),
               a.get("state"), tester.get("id")))
        return tester
    log("Tester create refused: " + error_text(status, payload))
    # The record may already exist for this app (409); try linking the
    # existing record into the group instead.
    query = urllib.parse.urlencode({"filter[email]": TESTER_EMAIL,
                                    "limit": "200"})
    status, payload = asc.call("GET", "/betaTesters?" + query)
    log("GET /betaTesters?filter[email] -> %s" % status)
    if status == 200:
        for tester in payload.get("data") or []:
            a = attrs(tester)
            log("  existing tester record <%s> state=%s id=%s"
                % (a.get("email"), a.get("state"), tester.get("id")))
            link_status, link_payload = asc.call(
                "POST",
                "/betaGroups/%s/relationships/betaTesters" % group["id"],
                {"data": [{"type": "betaTesters", "id": tester["id"]}]})
            log("POST /betaGroups/%s/relationships/betaTesters -> %s"
                % (group["id"], link_status))
            if link_status in (200, 201, 204):
                return tester
            log("Link refused: " + error_text(link_status, link_payload))
    return None


def ensure_build_assigned(asc, group, build):
    if attrs(group).get("hasAccessToAllBuilds"):
        log("Group has access to all builds; build %s is available to "
            "it automatically, no assignment call needed."
            % attrs(build).get("version"))
        return True
    status, payload = asc.call(
        "POST", "/betaGroups/%s/relationships/builds" % group["id"],
        {"data": [{"type": "builds", "id": build["id"]}]})
    log("POST /betaGroups/%s/relationships/builds -> %s"
        % (group["id"], status))
    if status in (200, 201, 204):
        log("Build %s assigned to group '%s'."
            % (attrs(build).get("version"), attrs(group).get("name")))
        return True
    log("Build assignment refused: " + error_text(status, payload))
    # Already assigned also surfaces as an error on some paths; verify.
    status, payload = asc.call(
        "GET", "/betaGroups/%s/relationships/builds?limit=200" % group["id"])
    log("GET /betaGroups/%s/relationships/builds -> %s"
        % (group["id"], status))
    if status == 200:
        ids = [d.get("id") for d in payload.get("data") or []]
        if build["id"] in ids:
            log("Build already assigned to the group (verified).")
            return True
    return False


def send_invitation(asc, app_id, tester):
    state = attrs(tester).get("state")
    if state in ("ACCEPTED", "INSTALLED"):
        log("Tester state is %s; no new invitation needed." % state)
        return True
    status, payload = asc.call("POST", "/betaTesterInvitations", {
        "data": {
            "type": "betaTesterInvitations",
            "relationships": {
                "app": {"data": {"type": "apps", "id": app_id}},
                "betaTester": {
                    "data": {"type": "betaTesters", "id": tester["id"]}
                },
            },
        }
    })
    log("POST /betaTesterInvitations -> %s" % status)
    if status in (200, 201):
        log("Invitation sent to %s." % TESTER_EMAIL)
        return True
    # Adding a tester to a group with a build already emails an invite;
    # a refusal here usually means one is already outstanding.
    log("Invitation call refused (invite may already be outstanding): "
        + error_text(status, payload))
    return False


def main():
    asc = Asc(make_jwt(os.environ["ASC_KEY_ID"],
                       os.environ["ASC_ISSUER_ID"],
                       os.environ["ASC_KEY_PATH"]))

    app = find_app(asc)
    if app is None:
        return finish(1)
    build = find_build(asc, app["id"])
    if build is None:
        return finish(1)
    build_attrs = attrs(build)
    log("Chosen build: version %s build %s processingState=%s"
        % (build.get("_marketing"), build_attrs.get("version"),
           build_attrs.get("processingState")))

    check_user(asc)

    groups = list_groups(asc, app["id"])
    if groups is None:
        return finish(1)

    internal = [g for g in groups if attrs(g).get("isInternalGroup")]
    # Prefer an all-builds internal group; else any internal group.
    internal.sort(key=lambda g: not attrs(g).get("hasAccessToAllBuilds"))
    group = internal[0] if internal else None
    if group is None:
        group = create_group(asc, app["id"], INTERNAL_GROUP_NAME, True)
        if group is None:
            return finish(1)
    kind = "internal"

    tester = find_in_group(asc, group["id"])
    if tester is None:
        tester = add_tester(asc, group)
    else:
        log("%s is already in internal group '%s' (state=%s)."
            % (TESTER_EMAIL, attrs(group).get("name"),
               attrs(tester).get("state")))

    if tester is None:
        log("Internal path blocked; falling back to an external group. "
            "External testers see the build only after Beta App Review "
            "passes for the first build of this version.")
        external = [g for g in groups
                    if not attrs(g).get("isInternalGroup")]
        group = external[0] if external else create_group(
            asc, app["id"], EXTERNAL_GROUP_NAME, False)
        if group is None:
            return finish(1)
        kind = "external"
        tester = find_in_group(asc, group["id"])
        if tester is None:
            tester = add_tester(asc, group)
        if tester is None:
            log("Could not add %s as internal or external tester."
                % TESTER_EMAIL)
            return finish(1)

    assigned = ensure_build_assigned(asc, group, build)

    # Verify membership from Apple's side, not just the create response.
    verified = find_in_group(asc, group["id"])
    if verified is None:
        log("Verification failed: %s is not listed in group '%s'."
            % (TESTER_EMAIL, attrs(group).get("name")))
        return finish(1)
    tester = verified

    invited = send_invitation(asc, app["id"], tester)

    log("RESULT: %s tester in group '%s' (id=%s), tester id=%s "
        "state=%s, build version %s build %s processingState=%s, "
        "build assigned=%s, invitation sent/confirmed=%s."
        % (kind, attrs(group).get("name"), group["id"], tester["id"],
           attrs(tester).get("state"), build.get("_marketing"),
           build_attrs.get("version"), build_attrs.get("processingState"),
           assigned, invited))
    if kind == "external":
        log("NOTE: external group - the invite delivers a build only "
            "after Beta App Review approves the first build.")
    if build_attrs.get("processingState") != "VALID":
        log("NOTE: build is not VALID yet; the invite becomes "
            "installable when processing finishes.")
    return finish(0 if assigned else 1)


if __name__ == "__main__":
    sys.exit(main())
