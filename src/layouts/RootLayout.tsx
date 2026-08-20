import { useEffect } from 'react';

import { Outlet, useLocation } from 'react-router-dom';

import Footer from '@components/layout/Footer';
import Header from '@components/layout/Header';
import { initLenis, destroyLenis } from '@lib/lenis';
import { generatePersonStructuredData } from '@utils/seo';

/**
 * RootLayout
 * Wraps every page with: Lenis smooth scroll, Header, page content (Outlet), Footer.
 * Scroll position is reset on route change.
 */
export default function RootLayout() {
  const { pathname } = useLocation();

  // Initialize Lenis smooth scroll on mount
  useEffect(() => {
    const lenis = initLenis();
    return () => {
      lenis.stop();
      destroyLenis();
    };
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const personSchema = generatePersonStructuredData();

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
