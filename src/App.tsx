import React, { Suspense, lazy, useState, useEffect, useCallback, useRef } from 'react';
import { useDeviceTier } from '@/shared/hooks/use-device-tier';
import { useLenis } from '@/shared/hooks/use-lenis';

import KaviroxPreloader from '@/components/ui/KaviroxPreloader';
import KaviroxHeader from '@/domains/marketing/components/kavirox-header';
import KaviroxHero from '@/domains/marketing/components/kavirox-hero';

// Lazy-load below-the-fold sections per docs/redesign/06-performance-tiers.md
const TechMarquee = lazy(() => import('@/domains/marketing/components/tech-marquee'));
const ProductsSection = lazy(() =>
  import('@/domains/products/components/products-section').then((m) => ({
    default: m.ProductsSection,
  }))
);
const KaviroxServices = lazy(() => import('@/domains/services/components/kavirox-services'));
const KaviroxCapabilities = lazy(() => import('@/domains/capabilities/components/kavirox-capabilities'));
const TrustSection = lazy(() => import('@/domains/marketing/components/trust-section'));
const ContactSection = lazy(() => import('@/domains/marketing/components/contact-section'));
const KaviroxFooter = lazy(() =>
  import('@/domains/marketing/components/kavirox-footer').then((m) => ({
    default: m.KaviroxFooter,
  }))
);
const ProductDetailView = lazy(() =>
  import('@/domains/products/components/product-detail-view').then((m) => ({
    default: m.ProductDetailView,
  }))
);

export function App() {
  const tier = useDeviceTier();

  // Lenis smooth scroll: Fine pointer + full tier only
  useLenis(tier);

  // Preserve scroll position when entering product detail view
  const savedScrollYRef = useRef<number>(0);

  // Lightweight SPA Router for /products/:slug, /portfolio, /discuss
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.search;
    }
    return '/';
  });

  const navigateTo = useCallback((path: string) => {
    if (typeof window === 'undefined') return;

    // Determine current sub-base for GitHub Pages (e.g. /trivax or '')
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const isRepoSubpath =
      pathParts.length > 0 &&
      pathParts[0] !== 'products' &&
      pathParts[0] !== 'portfolio' &&
      pathParts[0] !== 'discuss';
    const basePath = isRepoSubpath ? `/${pathParts[0]}` : '';

    if (path.startsWith('/#') || path.startsWith('#')) {
      const hash = path.includes('#') ? '#' + path.split('#')[1] : '';
      window.history.pushState({}, '', (basePath || '') + '/' + hash);
      setCurrentPath((basePath || '') + '/');
      // Ensure body scroll isn't locked by a closing mobile drawer
      document.body.style.overflow = '';
      const id = hash.replace(/^#/, '');
      const scrollToTarget = (attempt = 0) => {
        const el = document.getElementById(id);
        const lenis = (window as any).__lenis;
        if (el) {
          if (lenis) lenis.scrollTo(el, { duration: 1.0 });
          else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (attempt < 12) {
          setTimeout(() => scrollToTarget(attempt + 1), 50);
        }
      };
      setTimeout(() => scrollToTarget(0), 60);
      return;
    }

    if (path.startsWith('/discuss') || path.includes('/discuss?')) {
      savedScrollYRef.current = window.scrollY;
      const queryIndex = path.indexOf('?');
      const query = queryIndex !== -1 ? path.slice(queryIndex) : '';
      const targetUrl = `${basePath}/discuss${query}`;
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(targetUrl);
      window.scrollTo(0, 0);
      return;
    }

    if (path === '/portfolio' || path.endsWith('/portfolio')) {
      savedScrollYRef.current = window.scrollY;
      const targetUrl = `${basePath}/portfolio`;
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(targetUrl);
      window.scrollTo(0, 0);
      return;
    }

    if (path.includes('/products/')) {
      const slug = path.split('/products/')[1].replace(/[/?#].*$/, '');
      savedScrollYRef.current = window.scrollY;
      const targetUrl = `${basePath}/products/${slug}`;
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(targetUrl);
      window.scrollTo(0, 0);
      return;
    }

    // Return to main landing page
    window.history.pushState({}, '', (basePath || '') + '/');
    setCurrentPath((basePath || '') + '/');
    setTimeout(() => {
      window.scrollTo({ top: savedScrollYRef.current, behavior: 'instant' });
    }, 25);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const newPath = window.location.pathname + window.location.search;
      setCurrentPath(newPath);
      if (!newPath.includes('/products/')) {
        setTimeout(() => {
          window.scrollTo({ top: savedScrollYRef.current, behavior: 'instant' });
        }, 25);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Intercept local /products/ links for instant SPA transition without reload
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;

      if (href === '/') {
        e.preventDefault();
        if (cleanPathname !== '/') {
          navigateTo('/');
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (href.startsWith('/discuss') || href.includes('/discuss?')) {
        e.preventDefault();
        navigateTo(href);
      } else if (href === '/portfolio' || href.endsWith('/portfolio')) {
        e.preventDefault();
        navigateTo('/portfolio');
      } else if (href.includes('/products/')) {
        e.preventDefault();
        navigateTo(href);
      } else if (href.startsWith('/#') || href.startsWith('#')) {
        e.preventDefault();
        navigateTo(href);
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [currentPath, navigateTo]);

  // Check if current route is product detail, portfolio, or discuss
  const cleanPathname = currentPath.split('?')[0];
  const productMatch = cleanPathname.match(/\/products\/([^/?#]+)/);
  const currentProductSlug = productMatch ? productMatch[1] : null;
  const isPortfolioPage = /\/portfolio\/?$/.test(cleanPathname);
  const isDiscussPage = /\/discuss\/?$/.test(cleanPathname);
  const discussServiceParam = isDiscussPage
    ? new URLSearchParams(currentPath.includes('?') ? currentPath.split('?')[1] : '').get('service')
    : null;

  return (
    <div className="min-h-screen bg-bg text-text font-sans selection:bg-primary/30 selection:text-white relative">
      {/* 0. Optional Short Preloader (max 850ms, session-flagged, reduced-motion safe) */}
      <KaviroxPreloader />

      {currentProductSlug ? (
        /* Product Detail View */
        <Suspense
          fallback={
            <div className="min-h-screen bg-bg flex items-center justify-center text-primary font-mono text-xs">
              Loading product...
            </div>
          }
        >
          <ProductDetailView
            slug={currentProductSlug}
            onBack={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                navigateTo('/portfolio');
              }
            }}
            onNavigateProduct={(newSlug) => navigateTo(`/products/${newSlug}`)}
          />
        </Suspense>
      ) : isDiscussPage ? (
        /* Dedicated Discuss a Project Page (/discuss) */
        <>
          <KaviroxHeader />

          <main id="main-content" className="relative min-h-screen bg-bg pt-24">
            <Suspense fallback={<div className="w-full min-h-[600px] bg-bg" />}>
              <ContactSection
                isStandalonePage={true}
                initialService={discussServiceParam}
                onBack={() => navigateTo('/')}
              />
            </Suspense>
          </main>

          <Suspense fallback={<div className="w-full min-h-[120px] bg-bg" />}>
            <KaviroxFooter />
          </Suspense>
        </>
      ) : isPortfolioPage ? (
        /* Dedicated Portfolio Page (/portfolio) */
        <>
          <KaviroxHeader />

          <main id="main-content" className="relative min-h-screen bg-bg pt-24">
            <Suspense fallback={<div className="w-full min-h-[600px] bg-bg" />}>
              <ProductsSection
                isStandalonePage={true}
                onBack={() => navigateTo('/')}
                onOpenProduct={(slug) => navigateTo(`/products/${slug}`)}
              />
            </Suspense>
          </main>

          <Suspense fallback={<div className="w-full min-h-[200px] bg-surface" />}>
            <KaviroxFooter onNavigateProduct={(slug) => navigateTo(`/products/${slug}`)} />
          </Suspense>
        </>
      ) : (
        /* Landing Page Order (Projects live on /portfolio, not on main page) */
        <>
          {/* 1. Header (Liquid glass desktop, floating bar mobile) */}
          <KaviroxHeader />

          <main id="main-content" className="relative">
            {/* 2. Hero: 100svh, centered composition, restrained GradientASCII */}
            <KaviroxHero />

            <Suspense fallback={<div className="w-full h-24 bg-bg" />}>
              {/* 3. Marquee: Technologies we build with */}
              <TechMarquee />
            </Suspense>

            <Suspense fallback={<div className="w-full min-h-[600px] bg-bg" />}>
              {/* 4. Services: 11 focused engineering & commerce lines */}
              <KaviroxServices />
            </Suspense>

            <Suspense fallback={<div className="w-full min-h-[600px] bg-bg" />}>
              {/* 5. Process: How a project runs, Step 1..Step 6 */}
              <KaviroxCapabilities />
            </Suspense>

            <Suspense fallback={<div className="w-full min-h-[300px] bg-bg" />}>
              {/* 6. About and trust: Verifiable proof tiles */}
              <TrustSection />
            </Suspense>
          </main>

          <Suspense fallback={<div className="w-full min-h-[200px] bg-surface" />}>
            {/* 8. Footer: 4 columns, 7 product links, cropped wordmark watermark */}
            <KaviroxFooter onNavigateProduct={(slug) => navigateTo(`/products/${slug}`)} />
          </Suspense>
        </>
      )}
    </div>
  );
}

export default App;
