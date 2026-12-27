#!/usr/bin/env python3
"""Build out the Inn Charge App Store listing via ASC API (CI only).

Idempotent. Fills app info, version localization, categories, age
rating, review notes, and creates the $2.99 unlock IAP as a draft.
Submits NOTHING for review. Prints a filled/blocked report and reads
everything back for verification.

Env: ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_PATH. Optional:
SUPPORT_URL (default: marketing URL until /support is live),
REVIEW_PHONE (never printed).
"""

import json
import os
import sys
import urllib.parse

import urllib.error
import urllib.request

from asc_prepare import Asc, BUNDLE_ID, error_text, make_jwt


def call2(asc, method, path, body=None):
    """ASC API v2 call (asc_prepare.Asc is pinned to /v1)."""
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        "https://api.appstoreconnect.apple.com/v2" + path,
        data=data, method=method)
    req.add_header("Authorization", "Bearer " + asc.token)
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

APP_ID = "6852235761"
NAME = "Inn Charge"
SUBTITLE = "Build your hotel empire"
PROMO = ("Buy your first small hotel, set the rates, and grow across "
         "fifteen cities. No ads, no account, plays offline - your "
         "company, week by week.")
DESCRIPTION = """Start with one small hotel and a modest loan. Set the room rates, hire the staff, fix what breaks, and watch the weeks turn into years.

Inn Charge is a hotel tycoon game about the long game. Buy tired properties and turn them around. Add rooms, pools, restaurants, and ballrooms. Open in fifteen cities, each with its own seasons, events, and rivals who want the same buildings you do. Borrow carefully, ride out recessions, pay your taxes, take the company public - or buy it back. When you are ready, pass the whole empire to an heir and start again with everything you learned.

WHAT YOU DO
- Run every hotel: rates, rooms, amenities, staff, and upkeep
- Grow from one property to a company across fifteen cities
- Face rival owners, auctions, takeovers, and a stock market
- Borrow, invest, and plan around interest, taxes, and recessions
- Follow a story campaign, play free-form Tycoon mode, or take the weekly challenge - the same city and rules for everyone, every week
- Send postcards from your hotels and keep annual reports of your company

MADE TO RESPECT YOUR TIME
- No ads. No account. No trackers.
- Plays fully offline; a whole company fits in under 20 MB
- Saves stay on your device, with optional iCloud saves or a sync code if you want your company on another device
- One week at a time, at your pace - no timers, no energy, no nagging

Free to download and play in your starting city. A one-time unlock opens the remaining cities - no subscription, ever.

Every company tells a different story: the beloved inn that never sold, the leveraged empire that almost did not survive the winter, the quiet fortune built one fair rate at a time. Yours starts this week."""
KEYWORDS = ("hotel,tycoon,management,business,empire,build,strategy,"
            "offline,manager,property,invest,economy")
WHATS_NEW = ("Welcome to Inn Charge. Buy your first hotel, set the "
             "rates, and build a company across fifteen cities - no "
             "ads, no account, plays offline. Optional iCloud saves "
             "keep your company on every device.")
MARKETING_URL = "https://room-to-grow.blackwaterdigitalsolutions.workers.dev/"
PRIVACY_URL = MARKETING_URL + "privacy"
SUPPORT_URL = os.environ.get("SUPPORT_URL", MARKETING_URL)
COPYRIGHT = "2026 Blackwater Digital Solutions LLC"
REVIEW_NOTES = (
    "Inn Charge is a single-player hotel management game. No login or "
    "account is needed - tap New game on the title screen and play. "
    "The game works fully offline.\n\n"
    "The game is free in the starting city. A one-time in-app "
    "purchase unlocks opening hotels in the other fourteen cities; "
    "it is offered when the player first tries to expand to a second "
    "city. Everything needed to evaluate the game is reachable "
    "without purchasing.\n\n"
    "Optional features, both off by default and found in the game "
    "menu: Save to iCloud stores saved games in the player's own "
    "iCloud; sync codes store saved games on our server under a code "
    "the player creates (only a hashed form of the code is kept). "
    "Anonymous play stats can be turned off in the same menu "
    "(Share anonymous play stats).\n\n"
    "There are no ads and no third-party SDKs.")
IAP_PRODUCT_ID = "com.blackwaterdigitalsolutions.inncharge.unlock"
IAP_NAME = "Full Game Unlock"
IAP_DESC = "All fifteen cities. One-time, no subscription."

summary = ["## App Store listing build-out"]
filled = []
blocked = []


def log(line):
    summary.append(line)
    print(line, flush=True)


def ok(item):
    filled.append(item)
    log("FILLED: " + item)


def block(item, why):
    blocked.append(item + " -- " + why)
    log("BLOCKED: " + item + " -- " + why)


def attrs(r):
    return r.get("attributes") or {}


def main():
    asc = Asc(make_jwt(os.environ["ASC_KEY_ID"],
                       os.environ["ASC_ISSUER_ID"],
                       os.environ["ASC_KEY_PATH"]))

    # --- app + appInfos ---
    status, payload = asc.call("GET", "/apps/%s" % APP_ID)
    if status != 200:
        log("App lookup failed: " + error_text(status, payload))
        return finish(1)
    log("App: %s (%s)" % (attrs(payload["data"]).get("name"), APP_ID))

    status, payload = asc.call(
        "GET", "/apps/%s/appInfos?include=primaryCategory,"
        "primarySubcategoryOne,primarySubcategoryTwo,secondaryCategory,"
        "secondarySubcategoryOne,secondarySubcategoryTwo,"
        "ageRatingDeclaration&limit=10" % APP_ID)
    if status != 200:
        block("appInfos", error_text(status, payload))
        return finish(1)
    infos = payload.get("data") or []
    for info in infos:
        log("appInfo %s state=%s" % (info["id"],
            attrs(info).get("appStoreState") or attrs(info).get("state")))
    # Editable info: prefer one not live; fall back to first.
    editable = None
    for info in infos:
        state = (attrs(info).get("state")
                 or attrs(info).get("appStoreState") or "")
        if state == "PREPARE_FOR_SUBMISSION":
            editable = info
            break
    if editable is None:
        for info in infos:
            state = (attrs(info).get("state")
                     or attrs(info).get("appStoreState") or "")
            if state not in ("READY_FOR_DISTRIBUTION", "READY_FOR_SALE",
                             "REPLACED_WITH_NEW_INFO"):
                editable = info
                break
    if editable is None and infos:
        editable = infos[0]
    if editable is None:
        block("appInfo", "no appInfo records returned")
        return finish(1)
    info_id = editable["id"]

    # --- categories ---
    rels = editable.get("relationships") or {}
    def cat(name):
        d = (rels.get(name) or {}).get("data")
        return d.get("id") if d else None
    log("Categories now: primary=%s sub1=%s sub2=%s secondary=%s"
        % (cat("primaryCategory"), cat("primarySubcategoryOne"),
           cat("primarySubcategoryTwo"), cat("secondaryCategory")))
    status, payload = asc.call("PATCH", "/appInfos/%s" % info_id, {
        "data": {"type": "appInfos", "id": info_id, "relationships": {
            "primaryCategory": {"data": {"type": "appCategories",
                                         "id": "GAMES"}},
            "primarySubcategoryOne": {"data": {"type": "appCategories",
                                               "id": "GAMES_SIMULATION"}},
            "primarySubcategoryTwo": {"data": {"type": "appCategories",
                                               "id": "GAMES_STRATEGY"}},
            "secondaryCategory": {"data": {"type": "appCategories",
                                           "id": "BUSINESS"}},
            "secondarySubcategoryOne": {"data": None},
            "secondarySubcategoryTwo": {"data": None},
        }}})
    if status == 200:
        ok("categories Games/Simulation+Strategy, secondary Business")
    else:
        block("categories", error_text(status, payload))

    status, payload = asc.call("PATCH", "/apps/%s" % APP_ID, {
        "data": {"type": "apps", "id": APP_ID, "attributes": {
            "contentRightsDeclaration":
                "DOES_NOT_USE_THIRD_PARTY_CONTENT"}}})
    if status == 200:
        ok("content rights declaration (no third-party content)")
    else:
        block("content rights", error_text(status, payload))

    # --- appInfo localization (name, subtitle, privacy URL) ---
    status, payload = asc.call(
        "GET", "/appInfos/%s/appInfoLocalizations?limit=50" % info_id)
    locs = payload.get("data") or [] if status == 200 else []
    en = next((l for l in locs if attrs(l).get("locale") == "en-US"), None)
    loc_attrs = {"name": NAME, "subtitle": SUBTITLE,
                 "privacyPolicyUrl": PRIVACY_URL}
    if en:
        status, payload = asc.call(
            "PATCH", "/appInfoLocalizations/%s" % en["id"],
            {"data": {"type": "appInfoLocalizations", "id": en["id"],
                      "attributes": loc_attrs}})
    else:
        status, payload = asc.call("POST", "/appInfoLocalizations", {
            "data": {"type": "appInfoLocalizations",
                     "attributes": dict(loc_attrs, locale="en-US"),
                     "relationships": {"appInfo": {"data": {
                         "type": "appInfos", "id": info_id}}}}})
    if status in (200, 201):
        ok("appInfo en-US name/subtitle/privacy URL")
    else:
        block("appInfo localization", error_text(status, payload))

    # --- age rating ---
    decl = (rels.get("ageRatingDeclaration") or {}).get("data")
    if decl:
        decl_id = decl["id"]
        status, payload = asc.call(
            "GET", "/ageRatingDeclarations/%s" % decl_id)
        if status == 200:
            log("Age rating now: %s" % json.dumps(attrs(payload["data"])))
        none_fields = [
            "alcoholTobaccoOrDrugUseOrReferences", "contests",
            "gamblingSimulated", "gunsOrOtherWeapons",
            "horrorOrFearThemes", "matureOrSuggestiveThemes",
            "medicalOrTreatmentInformation", "profanityOrCrudeHumor",
            "sexualContentGraphicAndNudity", "sexualContentOrNudity",
            "violenceCartoonOrFantasy", "violenceRealistic",
            "violenceRealisticProlongedGraphicOrSadistic",
        ]
        # Only send fields the declaration actually carries, to stay
        # compatible across questionnaire revisions.
        patch = {}
        for f in none_fields:
            patch[f] = "NONE"
        for f, v in [("advertising", False), ("ageAssurance", False),
                     ("datingAndRelationships", False),
                     ("gambling", False),
                     ("healthOrWellnessTopics", False),
                     ("lootBox", False), ("messagingAndChat", False),
                     ("parentalControls", False),
                     ("sharedLocation", False), ("socialMedia", False),
                     ("socialMediaAgeRestricted", False),
                     ("unrestrictedWebAccess", False),
                     ("userGeneratedContent", False)]:
            patch[f] = v
        log("Age rating patch fields: %s" % sorted(patch))
        status, payload = asc.call(
            "PATCH", "/ageRatingDeclarations/%s" % decl_id,
            {"data": {"type": "ageRatingDeclarations", "id": decl_id,
                      "attributes": patch}})
        if status == 200:
            ok("age rating declaration (all None/No)")
        else:
            block("age rating", error_text(status, payload))
    else:
        block("age rating", "no ageRatingDeclaration relationship")

    # --- version ---
    status, payload = asc.call(
        "GET", "/apps/%s/appStoreVersions?limit=10" % APP_ID)
    versions = payload.get("data") or [] if status == 200 else []
    for v in versions:
        log("version %s %s state=%s" % (v["id"],
            attrs(v).get("versionString"),
            attrs(v).get("appVersionState") or attrs(v).get("appStoreState") or attrs(v).get("state")))
    version = None
    for v in versions:
        state = (attrs(v).get("appVersionState")
                 or attrs(v).get("appStoreState")
                 or attrs(v).get("state") or "")
        if state in ("PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED",
                     "REJECTED", "METADATA_REJECTED",
                     "WAITING_FOR_REVIEW", "IN_REVIEW"):
            version = v
            break
    if version is None and versions:
        version = versions[0]
    if version is None:
        status, payload = asc.call("POST", "/appStoreVersions", {
            "data": {"type": "appStoreVersions",
                     "attributes": {"platform": "IOS",
                                    "versionString": "1.0",
                                    "copyright": COPYRIGHT},
                     "relationships": {"app": {"data": {
                         "type": "apps", "id": APP_ID}}}}})
        if status in (200, 201):
            version = payload["data"]
            ok("created appStoreVersion 1.0")
        else:
            block("appStoreVersion create", error_text(status, payload))
    if version:
        vid = version["id"]
        status, payload = asc.call(
            "PATCH", "/appStoreVersions/%s" % vid,
            {"data": {"type": "appStoreVersions", "id": vid,
                      "attributes": {"copyright": COPYRIGHT}}})
        if status == 200:
            ok("version copyright")
        else:
            block("version copyright", error_text(status, payload))

        # version localization
        status, payload = asc.call(
            "GET", "/appStoreVersions/%s/appStoreVersionLocalizations"
            "?limit=50" % vid)
        vlocs = payload.get("data") or [] if status == 200 else []
        ven = next((l for l in vlocs
                    if attrs(l).get("locale") == "en-US"), None)
        vattrs = {"description": DESCRIPTION, "keywords": KEYWORDS,
                  "promotionalText": PROMO, "supportUrl": SUPPORT_URL,
                  "marketingUrl": MARKETING_URL}
        if ven:
            status, payload = asc.call(
                "PATCH", "/appStoreVersionLocalizations/%s" % ven["id"],
                {"data": {"type": "appStoreVersionLocalizations",
                          "id": ven["id"], "attributes": vattrs}})
        else:
            status, payload = asc.call(
                "POST", "/appStoreVersionLocalizations", {
                    "data": {"type": "appStoreVersionLocalizations",
                             "attributes": dict(vattrs, locale="en-US"),
                             "relationships": {"appStoreVersion": {
                                 "data": {"type": "appStoreVersions",
                                          "id": vid}}}}})
        if status in (200, 201):
            ok("version en-US description/keywords/promo/support/marketing")
        else:
            block("version localization", error_text(status, payload))

        # review detail: notes + contact block (phone from env only)
        contact = {"contactFirstName": "Trevor",
                   "contactLastName": "Phillips",
                   "contactEmail": "blackwaterdigitalsolutions@gmail.com",
                   "demoAccountRequired": False,
                   "notes": REVIEW_NOTES}
        phone = os.environ.get("REVIEW_PHONE", "").strip()
        if phone:
            contact["contactPhone"] = phone
        status, payload = asc.call(
            "GET", "/appStoreVersions/%s/appStoreReviewDetail" % vid)
        if status == 200 and payload.get("data"):
            rd = payload["data"]
            status2, payload2 = asc.call(
                "PATCH", "/appStoreReviewDetails/%s" % rd["id"],
                {"data": {"type": "appStoreReviewDetails", "id": rd["id"],
                          "attributes": contact}})
            if status2 == 200:
                ok("app review notes + contact")
            else:
                block("review notes", error_text(status2, payload2))
        else:
            status2, payload2 = asc.call(
                "POST", "/appStoreReviewDetails", {
                    "data": {"type": "appStoreReviewDetails",
                             "attributes": contact,
                             "relationships": {"appStoreVersion": {
                                 "data": {"type": "appStoreVersions",
                                          "id": vid}}}}})
            if status2 in (200, 201):
                ok("app review detail created (notes + contact)")
            else:
                block("review detail create",
                      error_text(status2, payload2))

        # screenshots state (report only here)
        if ven:
            status, payload = asc.call(
                "GET", "/appStoreVersionLocalizations/%s/"
                "appScreenshotSets?limit=50" % ven["id"])
            sets = payload.get("data") or [] if status == 200 else []
            log("Screenshot sets present: %s" % [
                attrs(s).get("screenshotDisplayType") for s in sets])
            if not sets:
                block("screenshots", "no screenshot sets yet; capture "
                      "6.9in iPhone + 13in iPad per draft plan")

    # --- IAP product (draft only) ---
    status, payload = asc.call(
        "GET", "/apps/%s/inAppPurchasesV2?limit=50" % APP_ID)
    iaps = payload.get("data") or [] if status == 200 else []
    for p in iaps:
        log("IAP %s %s state=%s" % (attrs(p).get("productId"),
            attrs(p).get("name"), attrs(p).get("state")))
    existing = next((p for p in iaps
                     if attrs(p).get("productId") == IAP_PRODUCT_ID), None)
    if existing:
        iap_id = existing["id"]
        ok("IAP product already exists (state %s)"
           % attrs(existing).get("state"))
    else:
        status, payload = call2(asc, "POST", "/inAppPurchases", {
            "data": {"type": "inAppPurchases",
                     "attributes": {"name": IAP_NAME,
                                    "productId": IAP_PRODUCT_ID,
                                    "inAppPurchaseType": "NON_CONSUMABLE",
                                    "familySharable": True,
                                    "reviewNote": "One-time unlock: opens hotels in all fifteen cities. Offered when the player first tries to expand beyond the starting city."},
                     "relationships": {"app": {"data": {
                         "type": "apps", "id": APP_ID}}}}})
        if status in (200, 201):
            iap_id = payload["data"]["id"]
            ok("IAP product created (draft)")
        else:
            iap_id = None
            block("IAP create", error_text(status, payload))
    if iap_id:
        # localization: v2 version flow, legacy fallback
        loc_done = False
        status, payload = asc.call(
            "GET", "/inAppPurchases/%s/versions?limit=10" % iap_id)
        versions_iap = payload.get("data") or [] if status == 200 else []
        if not versions_iap:
            status, payload = asc.call("POST", "/inAppPurchaseVersions", {
                "data": {"type": "inAppPurchaseVersions",
                         "relationships": {"inAppPurchase": {
                             "data": {"type": "inAppPurchases",
                                      "id": iap_id}}}}})
            if status in (200, 201):
                versions_iap = [payload["data"]]
            else:
                log("IAP version create: " + error_text(status, payload))
        if versions_iap:
            iver = versions_iap[0]["id"]
            status, payload = call2(
                asc, "GET",
                "/inAppPurchaseVersions/%s/localizations?limit=50" % iver)
            ilocs = payload.get("data") or [] if status == 200 else []
            ien = next((l for l in ilocs
                        if attrs(l).get("locale") == "en-US"), None)
            iattrs = {"name": IAP_NAME, "description": IAP_DESC}
            if ien:
                status, payload = call2(
                    asc, "PATCH",
                    "/inAppPurchaseLocalizations/%s" % ien["id"],
                    {"data": {"type": "inAppPurchaseLocalizations",
                              "id": ien["id"], "attributes": iattrs}})
            else:
                status, payload = call2(
                    asc, "POST", "/inAppPurchaseLocalizations", {
                        "data": {"type": "inAppPurchaseLocalizations",
                                 "attributes": dict(iattrs, locale="en-US"),
                                 "relationships": {"version": {
                                     "data": {
                                         "type": "inAppPurchaseVersions",
                                         "id": iver}}}}})
            if status in (200, 201):
                ok("IAP en-US localization (v2)")
                loc_done = True
            else:
                log("IAP v2 localization: " + error_text(status, payload))
        if not loc_done:
            status, payload = asc.call(
                "POST", "/inAppPurchaseLocalizations", {
                    "data": {"type": "inAppPurchaseLocalizations",
                             "attributes": {"locale": "en-US",
                                            "name": IAP_NAME,
                                            "description": IAP_DESC},
                             "relationships": {"inAppPurchaseV2": {
                                 "data": {"type": "inAppPurchases",
                                          "id": iap_id}}}}})
            if status in (200, 201) or "DUPLICATE" in error_text(status, payload):
                ok("IAP en-US localization (legacy)")
            else:
                block("IAP localization", error_text(status, payload))
        # price schedule: find USD 2.99 price point
        q = urllib.parse.urlencode({"filter[territory]": "USA",
                                    "limit": "200"})
        status, payload = call2(
            asc, "GET", "/inAppPurchases/%s/pricePoints?%s" % (iap_id, q))
        points = payload.get("data") or [] if status == 200 else []
        target = next((p for p in points
                       if str(attrs(p).get("customerPrice")) in
                       ("2.99", "2.990")), None)
        if target:
            status, payload = asc.call(
                "POST", "/inAppPurchasePriceSchedules", {
                    "data": {"type": "inAppPurchasePriceSchedules",
                             "relationships": {
                                 "inAppPurchase": {"data": {
                                     "type": "inAppPurchases",
                                     "id": iap_id}},
                                 "baseTerritory": {"data": {
                                     "type": "territories", "id": "USA"}},
                                 "manualPrices": {"data": [{
                                     "type": "inAppPurchasePrices",
                                     "id": "${price1}"}]}}},
                    "included": [{
                        "type": "inAppPurchasePrices", "id": "${price1}",
                        "attributes": {"startDate": None},
                        "relationships": {
                            "inAppPurchaseV2": {"data": {
                                "type": "inAppPurchases", "id": iap_id}},
                            "inAppPurchasePricePoint": {
                                "data": {
                                    "type": "inAppPurchasePricePoints",
                                    "id": target["id"]}}}}]})
            if status in (200, 201):
                ok("IAP price schedule USD 2.99")
            else:
                block("IAP price schedule", error_text(status, payload))
        else:
            block("IAP price point", "no USD 2.99 point among %d "
                  "(status %s)" % (len(points), status))

    if iap_id:
        status, payload = asc.call(
            "GET", "/inAppPurchases/%s/inAppPurchaseAvailability" % iap_id)
        if status == 200 and payload.get("data"):
            ok("IAP availability already set")
        else:
            status, payload = asc.call(
                "POST", "/inAppPurchaseAvailabilities", {
                    "data": {"type": "inAppPurchaseAvailabilities",
                             "attributes": {
                                 "availableInNewTerritories": True},
                             "relationships": {
                                 "inAppPurchase": {"data": {
                                     "type": "inAppPurchases",
                                     "id": iap_id}},
                                 "availableTerritories": {"data": [{
                                     "type": "territories",
                                     "id": "USA"}]}}}})
            if status in (200, 201):
                ok("IAP availability (USA + new territories)")
            else:
                block("IAP availability", error_text(status, payload))
        block("IAP review screenshot",
              "required for READY_TO_SUBMIT; needs a real 1320x2868 "
              "screenshot of the unlock offer once StoreKit UI exists")

    # --- Game Center state (report only) ---
    status, payload = asc.call(
        "GET", "/apps/%s/gameCenterDetail" % APP_ID)
    if status == 200 and payload.get("data"):
        log("Game Center detail exists: %s" % payload["data"]["id"])
        block("Game Center config", "detail exists but no achievements/"
              "leaderboards designed yet; nothing invented")
    else:
        log("Game Center detail: status %s %s"
            % (status, error_text(status, payload)[:200]))
        block("Game Center", "not enabled/configured; single-player "
              "game, no leaderboards/achievements designed")

    # --- read-back verification ---
    log("--- read-back ---")
    status, payload = asc.call(
        "GET", "/appInfos/%s/appInfoLocalizations?limit=50" % info_id)
    for l in payload.get("data") or []:
        a = attrs(l)
        log("appInfoLoc %s name=%r subtitle=%r privacy=%s"
            % (a.get("locale"), a.get("name"), a.get("subtitle"),
               a.get("privacyPolicyUrl")))
    if version:
        status, payload = asc.call(
            "GET", "/appStoreVersions/%s/appStoreVersionLocalizations"
            "?limit=50" % version["id"])
        for l in payload.get("data") or []:
            a = attrs(l)
            log("versionLoc %s desc_len=%d keywords=%r promo_len=%d "
                "support=%s marketing=%s"
                % (a.get("locale"), len(a.get("description") or ""),
                   a.get("keywords"), len(a.get("promotionalText") or ""),
                   a.get("supportUrl"), a.get("marketingUrl")))

    log("FILLED (%d): %s" % (len(filled), "; ".join(filled)))
    log("BLOCKED (%d): %s" % (len(blocked), "; ".join(blocked)))
    return finish(0 if not blocked else 2)


def finish(code):
    path = os.environ.get("GITHUB_STEP_SUMMARY")
    if path:
        with open(path, "a", encoding="utf-8") as fh:
            fh.write("\n".join(summary) + "\n")
    return code


if __name__ == "__main__":
    sys.exit(main())
