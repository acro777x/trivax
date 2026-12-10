import React, { useEffect, useState } from 'react';
import { MorphingNav, NavSection } from '@/components/ui/xevrion-morphing-nav';
import { Logo } from '@/shared/components/logo';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_SECTIONS: NavSection[] = [
  {
    label: 'Home',
    href: '/',
    links: [],
  },
  {
    label: 'Services',
    columns: 2,
    links: [
      {
        title: 'E-Commerce & Store UX',
        description: 'Storefronts, product pages & bundles',
        href: '/discuss?service=E-Commerce%20%26%20Store%20UX',
        icon: (
          <>
            <path d="M6 7h12l-1 12H7L6 7Z" />
            <path d="M9 7a3 3 0 0 1 6 0" />
          </>
        ),
      },
      {
        title: 'Website & Performance',
        description: 'Fast, SEO-ready React & Next.js sites',
        href: '/discuss?service=Website%20%26%20Performance',
        icon: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" />,
      },
      {
        title: 'Guided CX & Discovery',
        description: 'Product finders & recommendations',
        href: '/discuss?service=Guided%20CX%20%26%20Discovery',
        icon: (
          <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
        ),
      },
      {
        title: 'WhatsApp Automation',
        description: 'Order updates & conversational sales',
        href: '/discuss?service=WhatsApp%20Automation',
        icon: <path d="M4.5 18.5v-11a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-9Z" />,
      },
      {
        title: 'Email & Retention',
        description: 'Lifecycle flows & cart recovery',
        href: '/discuss?service=Email%20%26%20Retention',
        icon: (
          <>
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="m4 6 8 6 8-6" />
          </>
        ),
      },
      {
        title: 'Payments & Checkout',
        description: 'Razorpay, UPI & COD verification',
        href: '/discuss?service=Payments%20%26%20Checkout',
        icon: (
          <>
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="M3.5 9.5h17M7 14.5h3" />
          </>
        ),
      },
      {
        title: 'Analytics & Tracking',
        description: 'GA4, Meta CAPI & funnel reporting',
        href: '/discuss?service=Analytics%20%26%20Tracking',
        icon: <path d="M4.5 19.5v-6M9.5 19.5v-10M14.5 19.5v-7M19.5 19.5V5.5" />,
      },
      {
        title: 'Technical SEO & Schema',
        description: 'Indexation, speed & structured data',
        href: '/discuss?service=Technical%20SEO%20%26%20Schema',
        icon: (
          <>
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-4.2-4.2" />
          </>
        ),
      },
      {
        title: 'AI & RAG Chatbots',
        description: 'Brand-grounded assistants & handoff',
        href: '/discuss?service=AI%20%26%20RAG%20Chatbots',
        icon: <path d="M13 3.5 5.5 13.5H12l-1 7 7.5-10H12Z" />,
      },
      {
        title: 'SaaS & Product Build',
        description: 'End-to-end web & mobile apps',
        href: '/discuss?service=SaaS%20%26%20Product%20Build',
        icon: (
          <>
            <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
            <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
            <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
            <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
          </>
        ),
      },
      {
        title: 'Cloud & DevOps',
        description: 'Hosting, CI/CD, DNS & uptime',
        href: '/discuss?service=Cloud%20%26%20DevOps',
        icon: (
          <>
            <ellipse cx="12" cy="6.5" rx="7" ry="3" />
            <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
          </>
        ),
      },
      {
        title: 'Cybersecurity & VAPT',
        description: 'Access governance & security audits',
        href: '/discuss?service=Cybersecurity%20%26%20VAPT',
        icon: <path d="M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6Z" />,
      },
      {
        title: 'Custom APIs & Webhooks',
        description: 'ERP, CRM & payment integrations',
        href: '/discuss?service=Custom%20APIs%20%26%20Webhooks',
        icon: <path d="M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4" />,
      },
      {
        title: 'UI/UX & Design Systems',
        description: 'Accessible interfaces & prototypes',
        href: '/discuss?service=UI%2FUX%20%26%20Design%20Systems',
        icon: (
          <>
            <rect x="5" y="4" width="14" height="16" rx="2" />
            <path d="M9 8h6M9 12h6M9 16h4" />
          </>
        ),
      },
    ],
  },
  {
    label: 'Company',
    columns: 1,
    links: [
      {
        title: 'About Kavirox',
        description: 'Incubated at AIC-GBU, Greater Noida',
        href: '/#about',
        icon: (
          <>
            <path d="M4.5 20.5v-15h9v15M13.5 9.5h6v11M3 20.5h18" />
            <path d="M7.5 9h3M7.5 12.5h3M7.5 16h3M16.5 13h.01M16.5 16.5h.01" />
          </>
        ),
      },
      {
        title: 'Our Philosophy',
        description: 'Useful products, practical engineering',
        href: '/#about',
        icon: <path d="M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6Z" />,
      },
      {
        title: 'Start a Conversation',
        description: 'Tell us what you want to build',
        href: '/discuss',
        icon: (
          <>
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="m4 6 8 6 8-6" />
          </>
        ),
      },
    ],
  },
  {
    label: 'Portfolio',
    columns: 2,
    links: [
      {
        title: 'All Portfolio (7)',
        description: 'View every product and project',
        href: '/portfolio',
        icon: (
          <>
            <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
            <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
            <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
            <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
          </>
        ),
      },
      {
        title: 'Rakshak Setu',
        description: 'On-device AI voice scam shield',
        href: '/products/rakshak-setu',
        icon: <path d="M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6Z" />,
      },
      {
        title: 'GBU One',
        description: 'Offline-first university companion',
        href: '/products/gbu-one',
        icon: (
          <>
            <rect x="6" y="3.5" width="12" height="17" rx="2" />
            <path d="M10 17.5h4" />
          </>
        ),
      },
      {
        title: 'GBU SDMS',
        description: 'Role-based academic records ERP',
        href: '/products/gbu-sdms',
        icon: (
          <>
            <ellipse cx="12" cy="6.5" rx="7" ry="3" />
            <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
          </>
        ),
      },
      {
        title: 'Study Hub AI',
        description: 'Syllabus-grounded campus tutor',
        href: '/products/study-hub',
        icon: <path d="M4.5 18.5v-11a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-9Z" />,
      },
      {
        title: 'Try-Out',
        description: 'Virtual fashion try-on studio',
        href: '/products/try-out',
        icon: <path d="M13 3.5 5.5 13.5H12l-1 7 7.5-10H12Z" />,
      },
    ],
  },
  {
    label: 'Process',
    columns: 1,
    links: [
      {
        title: 'How a Project Runs',
        description: 'Six clear steps from discovery to launch',
        href: '/#process',
        icon: (
          <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </>
        ),
      },
      {
        title: 'Architecture & QA',
        description: 'Cross-device testing and security audits',
        href: '/#process',
        icon: <path d="m9 12 2 2 4-4M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6Z" />,
      },
      {
        title: 'Ongoing Support',
        description: 'Monitoring, updates & SLA care',
        href: '/#process',
        icon: <path d="M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4" />,
      },
    ],
  },
  {
    label: 'Resources',
    columns: 1,
    links: [
      {
        title: 'Tech Stack',
        description: 'Next.js, React, Shopify, Node.js & AI',
        href: '/#top',
        icon: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" />,
      },
      {
        title: 'Project Inquiry',
        description: 'Open the dedicated inquiry page',
        href: '/discuss',
        icon: <path d="M5 12h14m-7-7 7 7-7 7" />,
      },
      {
        title: 'Direct Email',
        description: 'info@kavirox.space',
        href: 'mailto:info@kavirox.space',
        icon: (
          <>
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="m4 6 8 6 8-6" />
          </>
        ),
      },
    ],
  },
];

const MOBILE_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Process', href: '/#process' },
  { label: 'About Kavirox', href: '/#about' },
];

export const KaviroxHeader: React.FC = () => {
  const [isTabletOrDesktop, setIsTabletOrDesktop] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      const wide = window.innerWidth >= 768;
      setIsTabletOrDesktop(wide);
      if (wide) setDrawerOpen(false);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth, { passive: true });
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  if (isTabletOrDesktop) {
    return (
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[min(760px,94vw)] flex justify-center">
        <MorphingNav
          sections={NAV_SECTIONS}
          label="Primary navigation"
          className="w-full"
          brand={<Logo size="sm" showDescriptor={false} href="/" />}
        />
      </header>
    );
  }

  return (
    <>
      {/* Mobile Sticky Frosted Bar */}
      <header className="fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-[440px]">
        <div className="flex items-center justify-between rounded-2xl bg-white/90 backdrop-blur-xl border border-line shadow-[0_8px_24px_rgba(10,13,10,0.08)] px-3.5 py-2">
          <Logo size="sm" showDescriptor={false} href="/" onClick={() => setDrawerOpen(false)} />

          <button
            type="button"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-surface border border-line text-text hover:text-primary active:scale-95 transition-all cursor-pointer"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-xs transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Thumb-friendly Slide-In Drawer */}
      <nav
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        className={`fixed top-0 right-0 z-50 h-[100dvh] w-[min(86vw,340px)] bg-white border-l border-line shadow-2xl flex flex-col justify-between p-6 pt-5 transition-transform duration-300 ease-out ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          paddingTop: 'max(1.25rem, env(safe-area-inset-top))',
          paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
        }}
      >
        <div>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-line">
            <Logo size="sm" showDescriptor={false} href="/" onClick={() => setDrawerOpen(false)} />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-surface border border-line text-text hover:text-primary cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <ul className="space-y-1.5">
            {MOBILE_LINKS.map((item, idx) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between min-h-[48px] px-3.5 py-2.5 rounded-xl text-base font-display font-semibold text-text hover:bg-surface hover:text-primary active:bg-surface-2 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-moss">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-5 border-t border-line space-y-3">
          <a
            href="/discuss"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-primary text-primary-ink font-display font-bold text-base hover:brightness-110 active:scale-[0.98] transition-all"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <p className="text-center font-mono text-xs text-text-muted">
            info@kavirox.space
          </p>
        </div>
      </nav>
    </>
  );
};

export default KaviroxHeader;
