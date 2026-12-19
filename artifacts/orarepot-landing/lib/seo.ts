import type { Metadata } from 'next';

export const SITE_URL = 'https://orarepot.com';
export const SITE_NAME = 'Ora Repot';
const SHARE_IMAGE = '/logo-orarepot-icon.png';

/** Browser-tab title for the home page (about 55 characters, keywords first after the brand). */
export const HOME_TITLE = 'ORAREPOT — API WHATSAPP OTP, BROADCAST WABA & KASIR POS';
export const HOME_DESCRIPTION =
  'Kirim OTP dan broadcast lewat WhatsApp Business API resmi Meta, balas chat pelanggan dengan AI, kelola kasir POS, plus pulsa dan voucher game.';

/** Titles show in uppercase in the browser tab and in share cards. */
export function upperTitle(title: string): string {
  return title.toLocaleUpperCase('id-ID');
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const path = input.path.startsWith('/') ? input.path : `/${input.path}`;
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const title = upperTitle(input.title);
  const branded = path === '/' ? HOME_TITLE : `${title} | ORAREPOT`;
  return {
    title: path === '/' ? { absolute: HOME_TITLE } : title,
    description: input.description,
    alternates: { canonical: path },
    openGraph: {
      title: branded,
      description: input.description,
      url,
      type: 'website',
      images: [{ url: SHARE_IMAGE, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary',
      title: branded,
      description: input.description,
      images: [SHARE_IMAGE],
    },
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}${SHARE_IMAGE}`,
    description:
      'WhatsApp OTP API, broadcast WhatsApp Business API, AI assistant, serta pulsa dan voucher digital.',
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: `${SITE_URL}${input.path}`,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: 'ID',
  };
}
