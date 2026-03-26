# Changelog

All notable changes to Help Now ATX v2 will be documented in this file.

---

## [Unreleased] — 2026-03-26

### 🔍 Data Integrity & Transparency Pass

**Principle: Accuracy over speed. Never publish false confidence.**

#### Changed
- `data/resources.json` — 415 previously unprocessed records now explicitly marked `verificationStatus: "unverified"` with note: "Community sourced — not yet independently verified"
- `components/SiteFooter.tsx` — Removed false "516+ verified resources, updated daily" copy. Replaced with honest "515 resources — verification in progress."
- `components/SiteFooter.tsx` — Added sitewide amber transparency notice with accurate verification counts
- `components/ResourceCard.tsx` — Added `VerificationBadge` component showing status on every card (Verified / Partially Verified / Unreachable / Unverified)
- `types/resource.ts` — Added `VerificationStatus`, `VerificationConfidence` types and new fields: `verificationStatus`, `verificationConfidence`, `verificationNote`, `verificationSources`, `contactEmail`, `websiteSource`

#### Added
- `PROJECT.md` — Master project document: client info, data state, directory structure, key decisions, rules
- `ROADMAP.md` — Phased work plan: Phase 0 (complete), Phase 1 (pipeline rebuild), Phase 2 (UX), Phase 3 (staff dashboard)

#### Fixed
- Disabled looping HFF Deep Verification Monitor cron job (was re-announcing same data every 15 min)

#### Current Verification State
| Status | Count |
|--------|-------|
| ✅ verified | 6 |
| 🔄 updated (partial) | 56 |
| ❌ unreachable | 38 |
| ⬜ unverified | 415 |
| **Total** | **515** |

---

## [2.0.0] - 2026-01-28

### 🎉 Complete Rebuild

Help Now ATX has been completely rebuilt from the ground up with Heart Forward Foundation co-branding and design system.

### Added

- **New Design System** — Dark theme with warm plum/ruby palette from Heart Forward Foundation
- **Typography** — Playfair Display headings + Inter body text via next/font
- **Crisis Ribbon** — Always-visible 988 hotline and crisis text line at top of every page
- **Co-Branding** — "Powered by Heart Forward Foundation" throughout
- **Cross-Platform Integration** — Links to HFF scholarships and resources with UTM tracking
- **Quiz/Assessment** — Interactive tool to match users with relevant resource categories
- **Share Tools** — Easy sharing via text, email, social media
- **Resource Submission** — Form for community members to submit new resources
- **Support Page** — Ways to contribute and help the mission

### Changed

- **Framework** — Upgraded from Next.js 14 to Next.js 16.1.6
- **React** — Upgraded from React 18 to React 19
- **Tailwind** — Upgraded from Tailwind 3 to Tailwind 4
- **Architecture** — Complete rewrite using App Router patterns
- **Resource Display** — New glass-effect cards with better information hierarchy
- **Mobile UX** — Improved touch targets and navigation

### Migrated

- **516+ Resources** — All verified resources from v1 database
- **8 Categories** — Crisis, Food, Housing, Healthcare, Recovery, Legal, Employment, Transportation
- **Route Structure** — All category URLs preserved for SEO continuity

### Technical

- Static site generation for all pages
- TypeScript throughout
- Accessible design (WCAG 2.1 AA target)
- Mobile-first responsive breakpoints
- Performance optimized (Lighthouse 90+ target)

---

## Pre-v2 History

### [1.0.0] - 2025-08-28

Initial release of Help Now ATX. See archived repo for full history:
https://github.com/L0v3Chrix/Recovery-Centered-Crisis-Response-Platform
