# Google Search Console export analysis — 2026-12-16

Source: eight GSC exports (Sep–Dec 2026). Machine snapshot of parsed data: `/opt/cursor/artifacts/gsc-maravilla-2026-12-16.json` (agent run).

## Executive summary

| Issue | GSC (Dec 14) | Production now (post–`main` Dec 16) | Action |
|-------|----------------|-------------------------------------|--------|
| Unparsable structured data (`null`) | 4 URLs | **Fixed** — live ld+json parses | **Validate fix** in GSC |
| Videos — missing `thumbnailUrl` | 10 items | **Fixed** — `generateVideoGallerySchema` | **Validate fix** in GSC |
| Video indexing — no watch URL | 2 pages | Partial — KCM links are landing page, not per-video | Add real video URLs or accept limited video indexing |
| Product snippets — `aggregateRating` | 0 items (was 1) | No `Product` schema in repo; rating is env-gated | Set `NEXT_PUBLIC_GBP_RATING` + `NEXT_PUBLIC_GBP_REVIEW_COUNT` in Vercel if GBP stars desired |
| Coverage | 16 indexed / 29 not indexed | Mixed technical + quality | See coverage table + URL inspection |
| Performance (3 mo) | Low clicks, rising impressions | Content/position play | Schools/amenities impressions without clicks — SERP snippets |

---

## 1. Unparsable structured data

**Issue:** Invalid top level element `"null"`.

| URL | Last crawled (GSC) |
|-----|-------------------|
| `/resources` | 2026-12-10 |
| `/about` | 2026-11-06 |
| `/buyers-guide` | 2026-11-06 |
| `/schools` | 2026-11-05 |

**Fix shipped:** Corrected `JSON.stringify([, …])` typos on these routes (merged to `main`).

**Verify (Dec 16):** All four URLs return valid `application/ld+json` with no `null` array elements.

**GSC:** Rich results → Unparsable structured data → **Validate fix**.

---

## 2. Videos (structured data)

**Issue:** Missing field `thumbnailUrl` on `VideoObject` (home + market-insights KCM gallery).

**Fix shipped:** `thumbnailUrl` / `contentUrl` / `embedUrl` in `generateVideoGallerySchema` (`src/lib/metadata.ts`).

**Verify (Dec 16):** `/` and `/market-insights` — 5 `VideoObject` entries each with `thumbnailUrl` set.

**GSC:** Videos → **Validate fix**.

---

## 3. Video indexing drilldown

| Page | Video URL in GSC |
|------|------------------|
| `/` | N/A |
| `/market-insights` | N/A |

**Cause:** `KCM_VIDEO_ENTRIES` use one affiliate landing URL for all titles (`src/data/kcm-videos.ts`). Schema marks them as videos but there is no distinct watch/embed URL per clip.

**Options:**

- **A (recommended when KCM gives links):** Per-video `url` / `contentUrl` / `embedUrl` in `kcm-videos.ts`.
- **B:** Drop `VideoObject` until URLs exist (removes rich-result errors, loses video rich hints).
- **C:** Keep current markup; accept limited video indexing.

---

## 4. Product snippets

**Issue label:** Missing `aggregateRating`. **Affected items:** 0 on latest chart day.

No `Product` type in application code. GSC may have flagged a merchant-style snippet attempt or a transient third-party block.

**If you want star ratings in schema:** set in Vercel production:

- `NEXT_PUBLIC_GBP_RATING` (e.g. `4.9`)
- `NEXT_PUBLIC_GBP_REVIEW_COUNT` (integer from GBP)

Values must match Google Business Profile exactly (`getAggregateRatingForSchema` in `src/lib/metadata.ts`).

---

## 5. Page indexing (coverage)

**Trend:** Indexed ~16–18; not indexed 29 (stable since Oct 2026).

| Reason | Pages | Validation |
|--------|-------|------------|
| Crawled - currently not indexed | 12 | Started |
| Discovered - currently not indexed | 7 | **Passed** |
| Page with redirect | 3 | **Failed** — inspect URLs in GSC drill-down |
| Blocked by robots.txt | 4 | Started — confirm not `/_next/static/` (fixed on `main`) |
| Excluded by noindex | 1 | Started — expected: `/search` |
| Not found (404) | 1 | Started — inspect URL in GSC |
| Alternate page with proper canonical | 1 | Started |

**Redirects:** Legacy paths map in `src/middleware.ts` (`/tour`, `/mls`, `/lc`, etc.). Open **Page with redirect → Failed** in GSC and confirm each URL returns **one hop** to `https://www.maravillahomesforsale.com/...`.

---

## 6. Performance on Search (last 3 months)

**Totals (chart peak days):** ~2 clicks / ~680+ impressions site-wide; homepage **322 impressions**, **9.7 avg position**, 0 clicks.

**Top pages by impressions (sample):**

| Page | Impressions | Clicks | Avg position |
|------|-------------|--------|----------------|
| `/` | 322 | 0 | 9.7 |
| `/schools` | 117 | 0 | 18.5 |
| `/amenities` | 72 | 0 | 12.9 |
| `/about` | 71 | 1 | 20.6 |
| `/contact` | 100 | 1 | 78.3 |
| `/homes` | 53 | 0 | 29.4 |

**Queries:** Mostly low-volume; many unrelated to Maravilla (e.g. “mandalay bay canal homes”). Focus content on Maravilla + North Las Vegas intent.

---

## 7. Links

Only **four** linking domains in export (Yahoo Local, Aeroleads ×2, MapQuest). Low external link count is normal for a hyperlocal site; NAP citations align with directories.

---

## Post-deploy checklist (manual GSC)

1. URL inspection → **Request indexing** for `/`, `/about`, `/resources`, `/schools`, `/buyers-guide`, `/homes` after deploy.
2. **Validate** unparsable structured data + video thumbnail fixes.
3. Open **Coverage → Page with redirect (Failed)** → export example URLs → compare to `middleware.ts` `redirectMap`.
4. Set GBP rating env vars if you want `aggregateRating` in JSON-LD.
5. Re-export in 7–14 days; diff against `.loop/last-run.json` + `npm run improvement-loop`.

---

## Automation

Weekly: `npm run improvement-loop` + GitHub Action `improvement-loop.yml` + skill `.cursor/skills/maravilla-self-improvement-loop/SKILL.md`.