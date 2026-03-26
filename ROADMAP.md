# HelpNow ATX — Roadmap

> Phased work plan. Update this as phases complete or priorities shift.
> All implementation decisions live in PROJECT.md.

---

## Phase 0 — Data Integrity & Transparency ✅ COMPLETE (March 26, 2026)

- [x] Audit full verification status (515 resources)
- [x] Mark all 415 unprocessed records as `unverified`
- [x] Update TypeScript types with VerificationStatus + VerificationConfidence
- [x] Add verification badges to ResourceCard component
- [x] Add sitewide transparency notice to footer
- [x] Remove false "516+ verified" copy
- [x] Build compiles clean, deployed to Vercel

---

## Phase 1 — Verification Pipeline Rebuild (Next)

**Goal:** Reliably verify all 515 resources with accurate confidence scoring.
**Principle:** Fewer runs, correct results > many runs, bad results.

### Architecture (approved in principle, pending final spec):

```
Stage 1: URL Discovery    → Brave Search API (HTTP, no browser)
Stage 2: Live Scrape      → Scrapling (uv venv) + Playwright fallback
Stage 3: IRS Cross-ref    → ProPublica API (HTTP, free)
Stage 4: Confidence Score → Pure Node logic
Stage 5: Report           → resources.final.json + human-review.csv
```

### Open questions before build:
- [ ] Brave API key location confirmed in .secrets/credentials.md?
- [ ] Crisis category (291 resources) — higher verification bar? Phone confirmation required?
- [ ] Who reviews human-review.csv? (Chrix for now, HFF staff later)
- [ ] Scrapling uv venv: install in `scripts/venv/` or project root?

### Tasks:
- [ ] Write PDR for pipeline (spec before code)
- [ ] Install Scrapling via `uv` in project-local venv
- [ ] Build Stage 1: URL Discovery (Brave API)
- [ ] Build Stage 2: Scrapling scraper
- [ ] Build Stage 3: ProPublica cross-reference
- [ ] Build Stage 4: Confidence scorer
- [ ] Build Stage 5: Reporter + review queue generator
- [ ] Build orchestrate.sh with resume capability
- [ ] Test on 50 records before full run
- [ ] Full run on all 515

---

## Phase 2 — Site Experience Improvements

- [ ] About page: update verification methodology section
- [ ] Resource detail pages (currently card-only, no detail view)
- [ ] Search improvements (currently basic string match)
- [ ] Crisis resources: phone-number validation badge (call went through = confirmed)
- [ ] Printable resource sheets per category
- [ ] "Last verified" dates showing on verified cards

---

## Phase 3 — Staff Dashboard (Planned, Spec First)

**What it needs to do:**
- Secure login (HFF staff accounts)
- Verification queue: review flagged/low-confidence resources
- Scholarship tracking: applicants, status, awards
- Donor management: contact log, giving history
- Resource submission review: approve/reject community submissions
- Verification pipeline status: see what's been run, what's pending

**Tech stack thinking (not decided):**
- Auth: Clerk or NextAuth (already on Next.js)
- DB: Supabase (Postgres + Row Level Security)
- Admin UI: custom (consistent with site design) or Retool/Basehub for speed

**Before building:**
- [ ] Write full PDR for dashboard
- [ ] Review with Chrix + Harold Shaw
- [ ] Decide auth provider
- [ ] Decide DB
- [ ] Approval required before any code

---

## Phase 4 — Data Quality Ongoing

- [ ] Monthly re-verification cron (Phase 1 pipeline, triggered carefully)
- [ ] Community submission review workflow
- [ ] Partner org direct data feeds
- [ ] "Report outdated info" button on each resource card

---

## Deferred / Parked

- Lightpanda cloud integration — endpoint dead (404), skip until service is stable
- Notte fallback — available via `.env.local`, defer to Phase 1
- Google Places API integration — needs key, defer to Phase 1 eval
