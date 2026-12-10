import * as React from "react";

export type SpinningBorderButtonProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: string;
  };

export const SpinningBorderButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  SpinningBorderButtonProps
>(function SpinningBorderButton(
  { children = "Request Demo", className, href, ...props },
  ref,
) {
  const baseClass =
    "group inline-flex overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(13,138,78,0.22)] rounded-full pt-[1.5px] pr-[1.5px] pb-[1.5px] pl-[1.5px] relative items-center justify-center" +
    (className ? " " + className : "");

  const innerContent = (
    <>
      {/* Spinning Green Border Beam (Visible on Hover) */}
      <span className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_65%,#0D8A4E_88%,#39FF88_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Default Static Green Border */}
      <span className="absolute inset-0 rounded-full bg-[#0D8A4E]/45 transition-opacity duration-300 group-hover:opacity-0" />

      {/* Crisp White Button Surface & Content */}
      <span className="flex items-center justify-center gap-2 uppercase transition-colors duration-300 group-hover:text-primary text-xs font-semibold text-text tracking-widest bg-gradient-to-b from-white to-[#F4F7F4] w-full h-full rounded-full pt-2.5 pr-6 pb-2.5 pl-6 relative shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] whitespace-nowrap">
        <span className="relative z-10">{children}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={baseClass}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={baseClass}
      {...props}
    >
      {innerContent}
    </button>
  );
});

export default SpinningBorderButton;
