#!/usr/bin/env python3
"""
HelpNow ATX — Resource Verification Pipeline
Powered by Notte browser AI + scraping

Run with: /opt/homebrew/bin/python3 scripts/verify-resources.py [--phase] [--batch N] [--id ID]

Phases:
  enrich      - Find missing website URLs (Google search by org name)
  verify      - Visit websites, extract current phone/address/hours/services
  recategorize- Fix the 291 resources stuck in "crisis" category
  all         - Run all phases (default)

Examples:
  python3 scripts/verify-resources.py --batch 5            # Test first 5
  python3 scripts/verify-resources.py --id res-2           # Test one
  python3 scripts/verify-resources.py --category crisis    # Just crisis records
  python3 scripts/verify-resources.py --phase all          # Full run (takes hours)
"""

import json
import argparse
import os
import re
import time
import warnings
warnings.filterwarnings("ignore")

from datetime import datetime, timezone
from pathlib import Path

from notte import NotteClient

# ── Config ────────────────────────────────────────────────────────────────────

NOTTE_API_KEY = os.environ.get("NOTTE_API_KEY", "").strip()
if not NOTTE_API_KEY:
    env_path = Path(__file__).parent.parent / ".env.local"
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            if line.startswith("NOTTE_API_KEY="):
                NOTTE_API_KEY = line.split("=", 1)[1].strip()

DATA_FILE   = Path(__file__).parent.parent / "data" / "resources.json"
OUTPUT_FILE = Path(__file__).parent.parent / "data" / "resources.verified.json"
LOG_FILE    = Path(__file__).parent.parent / "data" / "verification-log.json"

TODAY = datetime.now(timezone.utc).strftime("%Y-%m-%d")

# ── Load / Save ───────────────────────────────────────────────────────────────

def load_resources():
    with open(DATA_FILE) as f:
        return json.load(f)

def save_output(resources, log):
    with open(OUTPUT_FILE, "w") as f:
        json.dump(resources, f, indent=2)
    with open(LOG_FILE, "w") as f:
        json.dump(log, f, indent=2)
    print(f"\n✅ Saved {len(resources)} resources → {OUTPUT_FILE.name}")
    print(f"📋 Log → {LOG_FILE.name}")

# ── Phase: Recategorize ───────────────────────────────────────────────────────

CATEGORY_KEYWORDS = {
    "food":           ["food", "meal", "pantry", "hunger", "nutrition", "grocery", "fridge", "feeding"],
    "housing":        ["shelter", "housing", "homeless", "eviction", "rent", "home", "motel", "bed"],
    "healthcare":     ["health", "medical", "clinic", "dental", "mental health", "therapy", "counseling", "doctor", "nurse", "hospital"],
    "recovery":       ["recovery", "sobriety", "detox", "addiction", "substance", "sober", "AA", "NA", "rehab", "MAT", "naloxone", "narcan"],
    "legal":          ["legal", "attorney", "court", "rights", "immigration", "advocate", "law", "civil"],
    "employment":     ["employment", "job", "work", "training", "workforce", "career", "resume", "hire"],
    "transportation": ["transport", "bus", "ride", "transit", "vehicle", "pass", "uber"],
    "crisis":         ["crisis", "emergency", "hotline", "suicide", "domestic violence", "sexual assault", "988", "911"],
}

def recategorize_resources(resources):
    print("\n📦 Phase: Recategorize")
    changed = 0
    for r in resources:
        if r["category"] != "crisis":
            continue
        text = f"{r.get('name','')} {r.get('description','')} {' '.join(r.get('services',[]))}".lower()
        scores = {}
        for cat, kwords in CATEGORY_KEYWORDS.items():
            scores[cat] = sum(1 for kw in kwords if kw in text)
        best = max(scores, key=scores.get)
        if best != "crisis" and scores[best] >= 2:
            r["categoryOriginal"] = "crisis"
            r["category"] = best
            changed += 1
    print(f"  Recategorized {changed} records out of 'crisis'")
    return resources

# ── Phase: Enrich ─────────────────────────────────────────────────────────────

def enrich_resource(client, resource):
    """Find missing website URL via Notte search."""
    if resource.get("website"):
        return resource

    name = resource["name"]
    search_url = f"https://www.google.com/search?q={name.replace(' ', '+')}+Austin+TX+official+website"
    print(f"  🔍 {name}")

    try:
        result = client.scrape(
            url=search_url,
            instructions=(
                f"Find the official website URL for '{name}', a nonprofit or service provider in Austin, TX. "
                "Return ONLY the URL (starting with https://). "
                "Do not return google.com, yelp.com, facebook.com, or social media links. "
                "If no clear official site, return: NOT_FOUND"
            )
        )
        url = str(result).strip() if result else "NOT_FOUND"
        if url.startswith("http") and not any(x in url for x in ["google.", "yelp.", "facebook.", "twitter."]):
            resource["website"] = url
            resource["websiteSource"] = "notte-search"
            print(f"    ✅ {url}")
        else:
            resource["website"] = None
            print(f"    ❌ Not found")
    except Exception as e:
        print(f"    ⚠️  Error: {e}")

    time.sleep(2)  # Rate limiting
    return resource

# ── Phase: Verify ─────────────────────────────────────────────────────────────

def verify_resource(client, resource):
    """Visit resource website and verify current info."""
    url = resource.get("website")
    log_entry = {
        "id": resource["id"],
        "name": resource["name"],
        "url": url,
        "verified_at": TODAY,
        "status": "no_url",
        "notes": ""
    }

    if not url:
        resource["verificationStatus"] = "no_url"
        resource["lastVerified"] = TODAY
        return resource, log_entry

    print(f"  🌐 {resource['name']}")
    print(f"     {url}")

    try:
        result = client.scrape(
            url=url,
            instructions=(
                f"You are verifying a community resource listing for Austin, TX.\n"
                f"Current listing: Name={resource['name']}, Phone={resource.get('phone','unknown')}, "
                f"Address={resource.get('address','unknown')}\n\n"
                "Extract from this website:\n"
                "1. Is this organization still active? (true/false)\n"
                "2. Current phone number\n"
                "3. Current address\n"
                "4. Hours of operation\n"
                "5. Main services offered (list)\n\n"
                "Return ONLY valid JSON:\n"
                '{"active": true, "phone": "...", "address": "...", "hours": "...", '
                '"services": ["..."], "changed": true/false, "notes": "..."}'
            )
        )

        # Parse result — Notte may return dict directly or as string
        if isinstance(result, dict):
            data = result
        else:
            raw = str(result)
            json_match = re.search(r'\{.+\}', raw, re.DOTALL)
            if not json_match:
                raise ValueError(f"No JSON found in: {raw[:200]}")
            data = json.loads(json_match.group())

        if not data.get("active", True):
            resource["verificationStatus"] = "closed"
            log_entry["status"] = "closed"
            log_entry["notes"] = "Organization appears inactive or closed"
            print(f"     🚫 CLOSED")
        else:
            # Apply updates if changed
            updates = []
            if data.get("phone") and data["phone"] != resource.get("phone"):
                resource["phone"] = data["phone"]
                updates.append("phone")
            if data.get("address") and data["address"] != resource.get("address"):
                resource["address"] = data["address"]
                updates.append("address")
            if data.get("hours"):
                resource["hours"] = data["hours"]
                updates.append("hours")
            if data.get("services") and isinstance(data["services"], list):
                resource["services"] = data["services"]

            if updates:
                resource["verificationStatus"] = "updated"
                log_entry["status"] = "updated"
                log_entry["notes"] = f"Updated: {', '.join(updates)}"
                print(f"     🔄 UPDATED ({', '.join(updates)})")
            else:
                resource["verificationStatus"] = "verified"
                log_entry["status"] = "verified"
                print(f"     ✅ VERIFIED")

        resource["lastVerified"] = TODAY

    except Exception as e:
        resource["verificationStatus"] = "error"
        log_entry["status"] = "error"
        log_entry["notes"] = str(e)[:200]
        print(f"     ❌ Error: {str(e)[:80]}")

    time.sleep(3)  # Rate limiting
    return resource, log_entry

# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="HelpNow ATX Resource Verifier")
    parser.add_argument("--phase", choices=["enrich", "verify", "recategorize", "all"], default="all")
    parser.add_argument("--batch", type=int, default=None, help="Max resources to process")
    parser.add_argument("--id", type=str, default=None, help="Single resource ID")
    parser.add_argument("--category", type=str, default=None, help="Filter by category")
    args = parser.parse_args()

    resources = load_resources()
    log = {"run_date": TODAY, "phases": [], "results": [], "summary": {}}

    # Apply filters
    if args.id:
        work_ids = {args.id}
        work = [r for r in resources if r["id"] in work_ids]
    elif args.category:
        work = [r for r in resources if r["category"] == args.category]
    else:
        work = resources[:]

    if args.batch:
        work = work[:args.batch]

    print(f"\n🏥 HelpNow ATX Resource Verification")
    print(f"📅 {TODAY}")
    print(f"📊 Processing {len(work)} / {len(resources)} total resources")
    print(f"🔑 Notte API: {'✅' if NOTTE_API_KEY else '❌ MISSING'}\n")

    if not NOTTE_API_KEY:
        print("ERROR: Set NOTTE_API_KEY environment variable or in .env.local")
        return

    client = NotteClient(api_key=NOTTE_API_KEY)

    # Build lookup for updating resources in place
    resource_index = {r["id"]: i for i, r in enumerate(resources)}

    # ── Recategorize ──────────────────────────────────────────────────────
    if args.phase in ("recategorize", "all"):
        work = recategorize_resources(work)
        log["phases"].append("recategorize")

    # ── Enrich ────────────────────────────────────────────────────────────
    if args.phase in ("enrich", "all"):
        missing_url = [r for r in work if not r.get("website")]
        print(f"\n🔍 Phase: Enrich — {len(missing_url)} resources missing URLs")
        for i, r in enumerate(work):
            if not r.get("website"):
                print(f"  [{i+1}/{len(missing_url)}]", end=" ")
                work[work.index(r)] = enrich_resource(client, r)
        log["phases"].append("enrich")
        found = sum(1 for r in work if r.get("website"))
        print(f"\n  Found URLs for {found}/{len(work)} resources")

    # ── Verify ────────────────────────────────────────────────────────────
    if args.phase in ("verify", "all"):
        has_url = [r for r in work if r.get("website")]
        print(f"\n🌐 Phase: Verify — {len(has_url)} resources with URLs")
        for i, r in enumerate(work):
            if r.get("website"):
                print(f"  [{i+1}/{len(has_url)}]", end=" ")
                idx = work.index(r)
                work[idx], entry = verify_resource(client, r)
                log["results"].append(entry)
        log["phases"].append("verify")

    # Apply work back to full resources list
    for r in work:
        if r["id"] in resource_index:
            resources[resource_index[r["id"]]] = r

    # Summary
    statuses = {}
    for entry in log["results"]:
        s = entry["status"]
        statuses[s] = statuses.get(s, 0) + 1
    log["summary"] = statuses

    print(f"\n📊 Summary:")
    emoji = {"verified":"✅","updated":"🔄","closed":"🚫","error":"❌","no_url":"🔗"}
    for s, n in statuses.items():
        print(f"  {emoji.get(s,'❓')} {s}: {n}")

    save_output(resources, log)

    print("\n📋 Next steps:")
    print("  Review data/resources.verified.json")
    print("  Check data/verification-log.json for 'closed' records")
    print("  Then: cp data/resources.verified.json data/resources.json && git add -A && git commit -m 'data: verified resources' && git push")

if __name__ == "__main__":
    main()
