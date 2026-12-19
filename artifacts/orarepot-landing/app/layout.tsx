import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { LocaleProvider } from '@/components/i18n/locale-provider';
import { SiteChrome } from '@/components/layout/site-chrome';
import { TooltipProvider } from '@/components/ui/tooltip';
import { displayArchivo } from '@/lib/fonts/archivo';
import { dashboardPoppins } from '@/lib/fonts/dashboard';
import { HOME_DESCRIPTION, HOME_TITLE, organizationJsonLd } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: HOME_TITLE,
    template: '%s | ORAREPOT',
  },
  description: HOME_DESCRIPTION,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? 'https://orarepot.com',
  ),
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: 'website',
    images: [{ url: '/logo-orarepot-icon.png', alt: 'Ora Repot' }],
  },
  twitter: {
    card: 'summary',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/logo-orarepot-icon.png'],
  },
  icons: {
    icon: [
      { url: '/logo-orarepot-icon.png', type: 'image/png' },
      { url: '/logo-orarepot-icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/logo-orarepot-icon.png',
  },
};

/**
 * Shared root only — no flex on body (that broke landing/auth).
 * Marketing chrome / dashboard / auth each own their shell.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`h-full w-full ${dashboardPoppins.variable} ${displayArchivo.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased m-0 min-h-full h-full w-full text-base text-foreground bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LocaleProvider>
            <TooltipProvider delayDuration={0}>
              <SiteChrome>{children}</SiteChrome>
            </TooltipProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
