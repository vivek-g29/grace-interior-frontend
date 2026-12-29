const env = import.meta.env;

/**
 * Site-wide contact / branding settings (this used to come from the Spring Boot /api/site-config).
 * Change them here, OR set the matching VITE_SITE_* variables in Vercel -> Settings -> Environment Variables
 * (then redeploy) without touching code.
 */
export const DEFAULT_SITE = {
  brandName: env.VITE_SITE_BRAND_NAME || 'GRACE',
  phone: env.VITE_SITE_PHONE || '+971042584555',
  phoneLabel: env.VITE_SITE_PHONE_LABEL || '+971042584555',
  email: env.VITE_SITE_EMAIL || 'info@graceinteriorme.in',
  whatsapp: env.VITE_SITE_WHATSAPP || 'https://wa.me/971529248822',
  instagram: env.VITE_SITE_INSTAGRAM || '#',
  youtube: env.VITE_SITE_YOUTUBE || '#',
  reviewUrl: env.VITE_SITE_REVIEW_URL || 'https://www.google.com/',
  payUrl: env.VITE_SITE_PAY_URL || '#',
  facebook: env.VITE_SITE_FACEBOOK || '#',
  linkedin: env.VITE_SITE_LINKEDIN || '#',
};

// Photos/videos are served from /public/media. Can be a CDN URL ending in "/".
export const MEDIA_BASE = env.VITE_MEDIA_BASE || '/media/';
