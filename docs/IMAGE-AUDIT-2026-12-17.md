# Image audit — MaravillaHomesForSale.com

**Date:** 2026-12-17 (Pacific)  
**Site:** https://www.maravillahomesforsale.com

## Summary

Most on-site photos are stored in Git under `public/images/` and `public/photos/`. The app was rewriting those paths to **Cloudflare Images** (`imagedelivery.net`) on every page. As of this audit, **most hosted image IDs return 404**; agent portraits return **403**. When `next/image` tried the broken Cloudflare URL and fell back, the backup mapper sent **luxury** filenames to **`/images/pages/`**, which does not exist — so section heading images showed as broken.

**Fix (deployed in code):** Default to **Git paths** until `NEXT_PUBLIC_CF_IMAGES_READY=true` after a successful `npm run cf:images` upload. Correct luxury fallbacks in the catalog and `gitBackupFromCloudflareSrc`.

## Root causes

| Issue | Effect |
|--------|--------|
| `resolveSiteImage()` always preferred `imagedelivery.net` when account hash is set | Browser requested CF URLs that are not uploaded → 404/403 |
| `SiteImage` `onError` fallback used `maravilla/<stem>` → `/images/pages/<stem>.jpg` | `hero-home`, `listing-twilight` live under `/images/luxury/` → **404** → broken UI |
| CF 403 on `dr-jan-duffy` | Mitigated by Git agent paths when `CF_IMAGES_READY` is unset |

## Live check (sample)

| URL | HTTP |
|-----|------|
| `https://www.maravillahomesforsale.com/images/luxury/hero-home.jpg` | 200 |
| `https://www.maravillahomesforsale.com/images/pages/listing-twilight.jpg` | 404 |
| `https://imagedelivery.net/.../maravilla/hero-home/hero` | 404 |
| `https://imagedelivery.net/.../maravilla/dr-jan-duffy/portrait` | 403 |

## Pages audited (browser QA)

- **Home:** Hero and agent photo OK; **market overview** and **property categories** heading images were broken (wrong fallback paths). Category cards using `/images/luxury/*` directly were OK.
- **`/neighborhood`, `/market-data`:** Heroes and section images OK when served from Git/`/_next/image`.

## What you should do in Vercel

1. Deploy this fix (serves Git images by default).
2. When ready to use Cloudflare Images: run `npm run cf:images` with `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_API_TOKEN`, verify samples in the dashboard, then set **`NEXT_PUBLIC_CF_IMAGES_READY=true`** in Production.
3. Do **not** orange-cloud the Vercel hostname (DNS-only).

## Files touched

- `src/lib/config/cloudflare-images.ts` — `NEXT_PUBLIC_CF_IMAGES_READY`, luxury fallback stems
- `src/data/cloudflare-image-catalog.json` — luxury asset IDs
- `src/lib/config/agent.ts` — same delivery flag