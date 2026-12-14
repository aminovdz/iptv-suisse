export const SITE_URL = 'https://iptv-suisse.pro';
export const SITE_DOMAIN = 'iptv-suisse.pro';
export const SITE_NAME = 'IPTV Suisse';
export const CONTACT_EMAIL = 'contact@iptv-suisse.pro';
export const SUPPORT_EMAIL = 'support@castvera.com';
export const WHATSAPP_URL = 'https://wa.me/213550592200';
export const WHATSAPP_DISPLAY = '+213 550 59 22 00';
export const WHATSAPP_CHANNEL = 'https://whatsapp.com/channel/0029VayVaLpD8SE3bf8wMY3v';
export const TELEGRAM_CHANNEL = 'https://t.me/castvera_com';
export const DEFAULT_OG_IMAGE = '/images/og-banner.jpg';
export const LOGO_IMAGE = '/images/logo.png';

/**
 * Normalize any relative path or URL to a clean absolute URL on SITE_URL
 * with consistent non-trailing-slash formatting (except root `/`).
 */
export function absoluteUrl(input: URL | string = '/'): string {
  const url =
    input instanceof URL
      ? new URL(input.pathname, SITE_URL)
      : input.startsWith('http://') || input.startsWith('https://')
        ? new URL(input)
        : new URL(input.startsWith('/') ? input : `/${input}`, SITE_URL);

  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    url.pathname = url.pathname.slice(0, -1);
  }
  url.search = '';
  url.hash = '';
  return url.toString();
}

export interface HreflangAlternate {
  hreflang: string;
  href: string;
}

export const MULTILINGUAL_HUB_ALTERNATES: HreflangAlternate[] = [
  { hreflang: 'fr-CH', href: `${SITE_URL}/` },
  { hreflang: 'fr', href: `${SITE_URL}/` },
  { hreflang: 'de-CH', href: `${SITE_URL}/iptv-schweiz` },
  { hreflang: 'de', href: `${SITE_URL}/iptv-schweiz` },
  { hreflang: 'it-CH', href: `${SITE_URL}/iptv-svizzera` },
  { hreflang: 'it', href: `${SITE_URL}/iptv-svizzera` },
  { hreflang: 'en-CH', href: `${SITE_URL}/en/iptv-switzerland` },
  { hreflang: 'en', href: `${SITE_URL}/en/iptv-switzerland` },
  { hreflang: 'x-default', href: `${SITE_URL}/` },
];
