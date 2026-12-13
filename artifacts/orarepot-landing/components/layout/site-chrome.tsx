'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

function isAppShell(pathname: string) {
  return (
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/docs') ||
    pathname.startsWith('/pay') ||
    pathname.startsWith('/sign-in') ||
    pathname.startsWith('/register') ||
    pathname.startsWith('/forgot-password') ||
    pathname.startsWith('/invite') ||
    pathname.startsWith('/demo') ||
    pathname.startsWith('/order')
  );
}

/**
 * Marketing-only chrome. Dashboard/admin/auth render without landing navbar/footer.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const appShell = isAppShell(pathname);

  if (pathname.startsWith('/ora-repot-pos')) {
    return (
      <>
        <Navbar />
        {children}
      </>
    );
  }

  if (appShell) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
