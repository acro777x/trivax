import React from 'react';
import FooterSocials from '@/components/ui/FooterSocials';
import { Logo } from '@/shared/components/logo';

export interface KaviroxFooterProps {
  onNavigateProduct?: (slug: string) => void;
}

export const KaviroxFooter: React.FC<KaviroxFooterProps> = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-bg border-t border-line py-10 text-text-muted font-sans">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <Logo size="md" showDescriptor={true} href="/" />
          <p className="text-xs font-mono text-text-muted">
            BUILD. SECURE. GROW. • Incubated at AIC-GBU, Greater Noida
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-3">
          <FooterSocials />
          <span className="text-xs font-mono text-text-muted">
            &copy; {currentYear} Kavirox.space
          </span>
        </div>
      </div>
    </footer>
  );
};

export default KaviroxFooter;
