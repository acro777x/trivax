import React, { useState } from 'react';
import { serviceLines } from './service-data';
import { ChevronDown, Check, ArrowUpRight } from 'lucide-react';

export const KaviroxServices: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="services"
      className="relative w-full py-14 sm:py-20 bg-bg border-b border-line scroll-mt-24"
      aria-label="Kavirox Core Services"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        {/* Header */}
        <div className="max-w-xl mb-8">
          <span className="font-mono text-xs text-moss tracking-wide block mb-2">
            01 · Services
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-text tracking-tight leading-[1.1]">
            Focused engineering for products and commerce.
          </h2>
        </div>

        {/* Compact 3-Column Service Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {serviceLines.map((service) => {
            const Icon = service.icon;
            const isExpanded = !!expandedIds[service.id];

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl bg-surface border border-line hover:border-primary/45 p-4 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-md bg-white border border-line flex items-center justify-center text-primary shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-mono text-[11px] text-moss">
                        {service.number}
                      </span>
                    </div>
                    <a
                      href={`/discuss?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1 min-h-[44px] px-2 -mr-2 text-xs font-mono text-primary hover:underline"
                    >
                      <span>Discuss</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>

                  <h3 className="font-display font-bold text-base text-text leading-snug mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed line-clamp-2 mb-3">
                    {service.tagline}
                  </p>

                  {isExpanded && (
                    <ul className="space-y-1.5 mb-3 pt-2 border-t border-line/60">
                      {service.deliverables.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-[11px] text-text/85 leading-relaxed"
                        >
                          <Check className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-2.5 border-t border-line/60 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1 min-w-0">
                    {service.tools.slice(0, 2).map((tool) => (
                      <span
                        key={tool}
                        className="px-1.5 py-0.5 rounded bg-white border border-line text-[10px] font-mono text-text-muted truncate"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    className="inline-flex items-center gap-1 min-h-[44px] px-2 -mr-2 text-xs font-mono text-text-muted hover:text-primary shrink-0 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Less' : `${service.deliverables.length} deliverables`}</span>
                    <ChevronDown
                      className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KaviroxServices;
