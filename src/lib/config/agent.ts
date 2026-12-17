/**
 * Canonical Dr. Jan Duffy photo assets for on-page E-E-A-T, schema, and favicons.
 * Live files are served from Cloudflare Images (`imagedelivery.net/<hash>/<id>/<variant>`).
 * Git copies under /public/images remain the backup if a hosted URL fails.
 */
import {
  AGENT_CLOUDFLARE_IMAGE_ID,
  isCloudflareDeliveryPreferred,
  withGitImageBackup,
} from '@/lib/config/cloudflare-images';

const AGENT_GIT_BACKUP = {
  src: '/images/dr-jan-duffy-800.png',
  srcNav: '/images/dr-jan-duffy-256.png',
  srcThumb: '/images/dr-jan-duffy-128.png',
  srcSchema: '/images/dr-jan-duffy-512.png',
} as const;

const HOMEPAGE_OG_GIT = '/images/og-home.jpg';
export const HOMEPAGE_OG_CLOUDFLARE_IMAGE_ID = 'maravilla/og-home';

/** 1200×630 homepage share card for og:image and twitter:image (summary_large_image). */
export const HOMEPAGE_OG_IMAGE = {
  get src() {
    return withGitImageBackup(
      HOMEPAGE_OG_CLOUDFLARE_IMAGE_ID,
      'og',
      HOMEPAGE_OG_GIT
    );
  },
  alt: 'Luxury Maravilla homes for sale in North Las Vegas — Dr. Jan Duffy, REALTOR®. Call (702) 500-1953.',
  width: 1200,
  height: 630,
} as const;

/**
 * Agent portraits: serve committed Git assets until Cloudflare Images upload
 * succeeds for `maravilla/dr-jan-duffy` (hosted variants currently 403/404).
 * Set NEXT_PUBLIC_CF_IMAGES_READY=true after `npm run cf:images`.
 */
const agentImagesReady = isCloudflareDeliveryPreferred();

function agentSrc(
  variant: 'portrait' | 'nav' | 'thumbnail' | 'schema',
  gitPath: string
) {
  if (!agentImagesReady) return gitPath;
  return withGitImageBackup(AGENT_CLOUDFLARE_IMAGE_ID, variant, gitPath);
}

export const AGENT_PHOTO = {
  get src() {
    return agentSrc('portrait', AGENT_GIT_BACKUP.src);
  },
  get srcNav() {
    return agentSrc('nav', AGENT_GIT_BACKUP.srcNav);
  },
  get srcThumb() {
    return agentSrc('thumbnail', AGENT_GIT_BACKUP.srcThumb);
  },
  get srcSchema() {
    return agentSrc('schema', AGENT_GIT_BACKUP.srcSchema);
  },
  alt: 'Dr. Jan Duffy, REALTOR®, North Las Vegas',
  width: 800,
  height: 800,
} as const;

export const AGENT_NAME = 'Dr. Jan Duffy';
export const AGENT_JOB_TITLE = 'REALTOR®';
export const AGENT_LICENSE = 'S.0197614.LLC';
