import React from 'react';
import {
  Compass,
  Layers,
  Code2,
  FileCheck,
  Rocket,
  Repeat,
  CheckCircle2,
} from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Understanding Your Needs',
    description:
      'We assess your current product or digital system, identify where users encounter friction, and establish clear technical requirements.',
    chips: ['Architecture review', 'Scope alignment', 'Technical plan'],
    icon: Compass,
  },
  {
    step: 2,
    title: 'Design & Planning',
    description:
      'We architect intuitive, responsive user interfaces and map out backend data models, APIs, and permissions before coding begins.',
    chips: ['Design system', 'Data flow mapping', 'API specifications'],
    icon: Layers,
  },
  {
    step: 3,
    title: 'Clean Development',
    description:
      'We write modular, production-tested code designed for speed, security, and scalability across web and mobile platforms.',
    chips: ['TypeScript', 'Component architecture', 'Integrations'],
    icon: Code2,
  },
  {
    step: 4,
    title: 'Testing Everything',
    description:
      'We rigorously test user flows, security access, edge cases, and performance across real devices and network environments.',
    chips: ['Cross-device QA', 'Security audit', 'Performance tuning'],
    icon: FileCheck,
  },
  {
    step: 5,
    title: 'Smooth Launch',
    description:
      'We configure production infrastructure, DNS, SSL, databases, monitoring, and run controlled phased rollouts with rollback contingencies.',
    chips: ['CI/CD pipeline', 'Zero-downtime deploy', 'Audit checks'],
    icon: Rocket,
  },
  {
    step: 6,
    title: 'Ongoing Support',
    description:
      'We stay with you post-launch to monitor error rates, optimize latency, apply security patches, and build future product iterations.',
    chips: ['Continuous care', 'SLA response', 'Iterative updates'],
    icon: Repeat,
  },
];

export const KaviroxCapabilities: React.FC = () => {
  return (
    <section
      id="process"
      className="relative w-full py-14 sm:py-20 bg-bg border-b border-line scroll-mt-24"
      aria-label="Process: How a project runs"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="max-w-xl mb-8">
          <span className="font-mono text-xs text-moss tracking-wide block mb-2">
            02 · Process
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-text tracking-tight leading-[1.1] mb-2">
            How a project runs.
          </h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Six clear steps from first conversation to ongoing support.
          </p>
        </div>

        {/* Clean 3x2 Step Grid (No duplicate cards or floating icons) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={step.step}
                className="flex flex-col justify-between rounded-2xl bg-surface border border-line hover:border-primary/45 p-6 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-xs font-semibold text-primary">
                      Step 0{step.step}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-white border border-line flex items-center justify-center text-primary shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl text-text mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-line flex flex-wrap gap-1.5">
                  {step.chips.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-line text-[11px] font-mono text-text-muted"
                    >
                      <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KaviroxCapabilities;
