import React, { Suspense, lazy } from 'react';
import { useDeviceTier, isQaMode } from '@/shared/hooks/use-device-tier';
import { ASCII_RAMP } from '@/shared/tokens';
import SpinningBorderButton from '@/components/ui/spinning-border-button';

// Single restrained WebGL visual for the hero
const GradientASCII = lazy(() => import('@/components/ui/GradientASCII'));

export const KaviroxHero: React.FC = () => {
  const tier = useDeviceTier();
  const qa = isQaMode();
  const isFull = tier === 'full';

  const scrollTo = (id: string) => (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(`#${id}`, { duration: 1.0 });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative w-full h-[100svh] min-h-[640px] flex flex-col items-center justify-center overflow-hidden bg-bg isolate px-5 sm:px-8 text-center"
      aria-label="Kavirox Hero"
    >
      {/* Single restrained WebGL Gradient ASCII Horizon on crisp white */}
      <div className="absolute inset-0 -z-30 pointer-events-auto">
        <Suspense fallback={<div className="w-full h-full bg-white" />}>
          <GradientASCII
            colors={[...ASCII_RAMP]}
            shape="horizon"
            characters=" .:-=+*#"
            cellSize={isFull ? 18 : 24}
            density={0.65}
            glyphOpacity={0.55}
            glow={0.1}
            depthOfField={0}
            flicker={0.1}
            softness={0.6}
            scale={1}
            flow={0.35}
            speed={0.8}
            gradientOpacity={0.6}
            grain={0.03}
            variation={0}
            mouseInteraction={isFull}
            scrambleRadius={0.08}
            clickEffect="wave"
            intro={!qa}
            lightMode={true}
            dpr={typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1}
            fontFamily="Geist Mono Variable"
            className="w-full h-full"
          />
        </Suspense>
      </div>

      {/* Soft white radial vignette for crisp legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 46%, rgba(13, 138, 78, 0.06) 0%, rgba(109, 143, 99, 0.06) 32%, rgba(255, 255, 255, 0.86) 72%, #FFFFFF 100%)',
        }}
      />

      {/* Minimal Centered Composition */}
      <div className="relative z-10 max-w-3xl w-full mx-auto flex flex-col items-center justify-center pt-16 pb-10">
        {/* Display Headline */}
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[74px] text-text tracking-tight leading-[1.12] mb-6 caret-transparent select-none">
          <span className="block">Products that</span>
          <span className="block">
            <span className="text-primary">solve</span> problems.
          </span>
        </h1>

        {/* Quiet Second Line */}
        <p className="font-display text-lg sm:text-xl md:text-2xl text-text/85 font-medium tracking-tight mb-4">
          Technology that moves businesses forward.
        </p>

        {/* Supporting Paragraph */}
        <p className="text-text-muted text-sm sm:text-base leading-relaxed max-w-xl text-pretty mb-8">
          We build digital products and deliver software, AI, automation, security and growth solutions.
          Explore our products, or work with us to build what your business needs.
        </p>

        {/* Minimal Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-xs sm:max-w-none mb-12">
          <SpinningBorderButton href="/portfolio" className="w-full sm:w-auto">
            Explore Portfolio
          </SpinningBorderButton>

          <SpinningBorderButton href="/discuss" className="w-full sm:w-auto">
            Discuss a Project
          </SpinningBorderButton>
        </div>

        {/* Bottom Brand Line */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-xs font-mono text-text-muted">
          <span className="text-primary font-semibold tracking-[0.22em]">
            BUILD. SECURE. GROW.
          </span>
          <span className="hidden sm:inline text-moss/60">•</span>
          <span>Incubated at AIC-GBU, Greater Noida</span>
        </div>
      </div>
    </section>
  );
};

export default KaviroxHero;
