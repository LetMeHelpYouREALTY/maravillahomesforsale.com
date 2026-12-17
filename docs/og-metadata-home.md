# Open Graph & Twitter metadata — `/`

| Tag | Value |
|-----|--------|
| **pathname** | `/` |
| **title** | Luxury Maravilla Homes for Sale \| North Las Vegas \| Dr. Jan Duffy |
| **description** | Luxury Maravilla estate homes in North Las Vegas ZIP 89031. Private tours, listing strategy, and market analysis from Dr. Jan Duffy, REALTOR®. Call (702) 500-1953. |
| **og:title** | *(same as title)* |
| **og:description** | *(same as description)* |
| **og:url** | https://www.maravillahomesforsale.com/ |
| **og:site_name** | Maravilla Homes for Sale \| North Las Vegas \| Dr. Jan Duffy |
| **og:image** | https://imagedelivery.net/byE6BTe9lNqo21V57n4aPQ/maravilla/og-home/og |
| **og:image:width** | 1200 |
| **og:image:height** | 630 |
| **twitter:card** | summary_large_image |
| **twitter:title** | *(same as title)* |
| **twitter:description** | *(same as description)* |
| **twitter:image** | *(same absolute URL as og:image)* |

## Asset

- **Source file:** `public/images/og-home.jpg` (1200×630-safe crop via Cloudflare `og` variant).
- **After replacing the image:** run `CLOUDFLARE_ACCOUNT_ID=... CLOUDFLARE_API_TOKEN=... npm run cf:images` so `imagedelivery.net/.../maravilla/og-home/og` updates.

## Code

- Copy: `src/app/page.tsx` (`homepageTitle`, `homepageDescription`, `genMetadata`).
- Image id: `HOMEPAGE_OG_CLOUDFLARE_IMAGE_ID` in `src/lib/config/agent.ts`.