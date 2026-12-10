import React, { useEffect, useRef } from 'react';
import { PRODUCTS_DATA } from '../data/products-data';
import { StatusBadge } from './status-badge';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isQaMode } from '@/shared/hooks/use-device-tier';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProductsSectionProps {
  onOpenProduct: (slug: string) => void;
  onBack?: () => void;
  isStandalonePage?: boolean;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onOpenProduct,
  onBack,
  isStandalonePage = false,
}) => {
  const portfolioGridRef = useRef<HTMLDivElement>(null);
  const qa = isQaMode();

  useEffect(() => {
    if (qa || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (portfolioGridRef.current) {
        gsap.fromTo(
          portfolioGridRef.current.children,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: portfolioGridRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [qa]);

  const handleKeyDown = (e: React.KeyboardEvent, slug: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenProduct(slug);
    }
  };

  return (
    <section
      id="products"
      className={`relative w-full ${isStandalonePage ? 'pt-8 pb-24' : 'py-20 sm:py-28'} bg-bg border-b border-line`}
      aria-label="Kavirox Portfolio"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        {isStandalonePage && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[44px] px-2 -ml-2 text-xs font-mono text-text-muted hover:text-primary transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to home</span>
          </button>
        )}

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="font-mono text-xs text-moss tracking-wide block mb-3">
              Portfolio
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-text tracking-tight leading-[1.08]">
              Things we have built, and things in progress.
            </h1>
          </div>
          <p className="text-sm text-text-muted max-w-sm leading-relaxed">
            Every project in our portfolio shows its real stage — whether built, in campus pilot, prototype, or active development.
          </p>
        </div>

        {/* Portfolio Grid (All 7 Projects) */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <span className="font-mono text-xs text-text-muted">
              All products &amp; projects
            </span>
            <span className="font-mono text-xs text-moss">
              {PRODUCTS_DATA.length} total
            </span>
          </div>

          <div
            ref={portfolioGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {PRODUCTS_DATA.map((product, idx) => (
              <article
                key={product.slug}
                role="button"
                tabIndex={0}
                onClick={() => onOpenProduct(product.slug)}
                onKeyDown={(e) => handleKeyDown(e, product.slug)}
                className="group flex flex-col justify-between rounded-xl bg-[radial-gradient(120%_80%_at_50%_0%,rgba(85,118,76,0.08)_0%,rgba(247,248,247,0.98)_55%,#FFFFFF_100%)] border border-line hover:border-primary/60 hover:shadow-[0_10px_28px_rgba(13,138,78,0.08)] p-5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-moss">
                      {String(idx + 1).padStart(2, '0')} · {product.category}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors shrink-0" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-text group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                    {product.oneLine}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-line/60 flex items-center justify-between">
                  <StatusBadge status={product.status} type={product.statusType} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
