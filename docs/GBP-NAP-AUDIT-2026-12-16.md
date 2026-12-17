# Google Business Profile ↔ site NAP audit — 2026-12-16

**GBP source:** [owner share link](https://share.google/tIV5GO4vh6sbnKv4T) (Maps entity `kgmid=/g/11ybt7h81t`).  
**Canonical config:** `src/lib/config/business-info.ts` (single source of truth).

## GBP canonical NAP (verified on Maps, logged-out)

| Field | Value |
|-------|--------|
| **Name** | Maravilla Homes \| Homes by Dr. Jan Duffy |
| **Address** | 5135 W Washburn Rd Suite 201, North Las Vegas, NV 89031 |
| **Phone** | (702) 500-1953 |
| **Website** | https://www.maravillahomesforsale.com/ |
| **Primary category** | Real estate agent |
| **Hours (sample day)** | 8:00 AM–8:00 PM (site uses **Daily 8:00 AM–8:00 PM** — confirm all weekdays match in GBP manager) |
| **Attributes** | Women-owned, LGBTQ+ friendly, wheelchair-accessible entrance & parking |
| **Email** | DrDuffy@MaravillaHomesForSale.com (site; not always shown on public Maps card) |

Screenshots: `/opt/cursor/artifacts/gbp-maravilla-profile.png` (agent run).

## Site implementation scorecard

| GBP requirement | Status |
|-----------------|--------|
| Exact **name** in visible NAP + JSON-LD `Organization` / `RealEstateAgent` | ✅ `BUSINESS_INFO.name` — footer, `GbpLocalProof`, schema |
| Exact **address** visible + `PostalAddress` in schema | ✅ All pages via `GbpLocalProof`, `AgentIdentityBand`, footer, contact |
| Exact **phone** — CTAs, speakable copy, `tel:` + schema `telephone` | ✅ Centralized; automated check on `/` |
| **Hours** visible | ✅ Footer + `GbpLocalProof` + `openingHoursSpecification` (08:00–20:00 daily) |
| **Map** embed + Directions | ✅ `GoogleMap` + `maps.directions` |
| Call / Directions / **Google review** buttons | ✅ `GbpLocalProof` + footer |
| **GBP link** | ✅ Updated to owner share URL |
| FAQ + `FAQPage` schema | ✅ `PageFAQSection` / `MARAVILLA_FAQS` |
| `llms.txt` with NAP | ✅ `/llms.txt` |
| Reviews in schema | ⚠️ Optional — set `NEXT_PUBLIC_GBP_RATING` + `NEXT_PUBLIC_GBP_REVIEW_COUNT` in Vercel to match GBP |
| **Third-party phone** | ⚠️ FUB Widget Tracker on site may show **702-500-1942** — fix in FUB admin, not repo |

## Intentional naming

- **SEO title** (`SITE_SEO_TITLE`): “Maravilla Homes for Sale \| North Las Vegas \| Dr. Jan Duffy” — search branding, not the legal GBP string.
- **Nav short label:** “Maravilla Homes” / “Maravilla Homes for Sale” for space; full GBP name on `aria-label`, `title`, footer, and GBP band.

## Not in codebase (manual GBP)

- Calendly / appointment URL shown on Maps — keep in sync with site widgets.
- GBP **posts** (e.g. home value report) — publish on GBP; optional to mirror on `/blog`.
- Re-request **URL inspection** in Search Console after NAP deploy.

## Automation

`npm run improvement-loop` checks homepage for GBP name, address, phone, and hours strings.