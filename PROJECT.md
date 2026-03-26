# HelpNow ATX — Project Master Document

> Single source of truth for this project. Everything lives here or in a file referenced from here.
> **Do not start work without reading this first.**

---

## Client

**Organization:** Heart Forward Foundation (HFF)
**Site:** helpnowatx.com (deployed via Vercel)
**GitHub:** connected to Vercel auto-deploy on `main`
**Primary Contact:** Harold Shaw
**RTV Contact:** Chrix (Raize The Vibe)
**Agent:** Daniel 🧭

---

## What This Is

A public-facing resource directory for Austin, TX — connecting people in crisis, recovery, and need to real local help. Powered by Heart Forward Foundation. Lives at helpnowatx.com.

**Mission-critical principle:** Accuracy over speed. People's lives depend on this data being correct.

---

## Current Status (March 2026)

| Metric | Value |
|--------|-------|
| Total resources | 515 |
| Fully verified | 6 |
| Partially verified (IRS match) | 56 |
| Unreachable | 38 |
| Unverified (community sourced) | 415 |
| Has website URL | 30 |
| Contact emails harvested | 2 |

**Live site:** All resources now display honest verification status badges. Transparency notice in footer.

---

## Directory Structure

```
helpnowatx-v2/
├── app/                    # Next.js pages
├── components/             # Shared UI components
│   ├── ResourceCard.tsx    # Shows verification badges
│   ├── SiteFooter.tsx      # Includes transparency notice
│   └── ...
├── data/
│   ├── resources.json              # LIVE DATA — what the site reads
│   ├── resources.deep-verified.json # Source of truth after verification runs
│   ├── resources.verified.json     # Legacy (earlier pass)
│   ├── deep-verify-log.json        # Audit log from verification runs
│   └── verification-log.json       # Legacy verification log
├── scripts/
│   ├── deep-verify.js      # Browser-based verifier (needs rebuild — see ROADMAP)
│   └── verify-resources.py # Python verifier (legacy)
├── lib/
│   └── resources.ts        # Data access layer
├── types/
│   └── resource.ts         # TypeScript types incl. VerificationStatus
├── PROJECT.md              # ← You are here
├── ROADMAP.md              # Phased work plan
├── CHANGELOG.md            # What changed and when
└── VERIFICATION.md         # Verification methodology (needs update)
```

**Rule:** All work stays inside this directory. No scattered scripts elsewhere.

---

## Data Flow

```
Source data → data/resources.json → lib/resources.ts → components → pages
                    ↑
         scripts/ verification pipeline
         (writes back to data/ files only)
```

---

## Key Decisions Made

| Date | Decision | Reason |
|------|----------|--------|
| 2026-03-26 | Mark all 415 unprocessed records as `unverified` | Accuracy over false confidence |
| 2026-03-26 | Add verification badges to ResourceCard UI | Transparency for users |
| 2026-03-26 | Add sitewide transparency notice to footer | Ethical publishing standard |
| 2026-03-26 | Killed HFF Deep Verification Monitor cron | Was looping, sending same output |
| 2026-03-26 | Decided NOT to rebuild verify script until architecture is right | Avoid scripts-at-data mistake |
| 2026-03-26 | Future: secure login dashboard for staff | Track scholarships, donors, verification |

---

## Future: Staff Dashboard (Planned)

**Goal:** Secure web portal for HFF staff to manage:
- Resource verification queue
- Scholarship tracking
- Donor management
- Verification pipeline monitoring

**Status:** PDR/spec not yet written. This will define the backend architecture before ANY pipeline is built.

**See ROADMAP.md Phase 3.**

---

## Contacts & Credentials

- `.env.local` — Notte API key (for scraping fallback)
- Lightpanda token in `scripts/deep-verify.js` — **DEAD, cloud endpoint returns 404**
- Vercel project: connected to GitHub `main` branch

---

## Rules for This Project

1. **Never write to `data/resources.json` without a backup and a git commit**
2. **All scripts go in `scripts/` — no one-off files in root**
3. **Update CHANGELOG.md with every meaningful change**
4. **Update this file when decisions are made**
5. **No cron jobs pointing at this project without an exit condition**
6. **Accuracy over speed — always**
