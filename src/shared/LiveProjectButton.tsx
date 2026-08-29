import type { ComponentPropsWithoutRef } from "react";

interface LiveProjectButtonProps extends ComponentPropsWithoutRef<"a"> {
  label?: string;
}

/**
 * Pill used on project cards to link out to the live, shipped result or the
 * source on GitHub. "Live Demo" gets a solid brand-gradient treatment; the
 * GitHub link gets a glowing outline. Both get a matching icon and a subtle
 * lift/scale on hover so they read as clickable, high-intent CTAs.
 */
export default function LiveProjectButton({
  label = "Live Project",
  className = "",
  href = "#",
  ...rest
}: LiveProjectButtonProps) {
  const isGithub = /github/i.test(label);

  if (isGithub) {
    return (
      <a
        href={href}
        className={`group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA]/70 px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#D7E2EA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#a78bfa] hover:text-white sm:px-9 sm:py-3.5 sm:text-sm ${className}`}
        style={{ boxShadow: "0 0 0 rgba(167,139,250,0)" }}
        onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 22px rgba(167,139,250,0.45)")}
        onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 0 rgba(167,139,250,0)")}
        {...rest}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 flex-shrink-0 fill-current transition-transform duration-200 group-hover:rotate-[6deg]"
          aria-hidden="true"
        >
          <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.03-.71.08-.7.08-.7 1.14.08 1.74 1.17 1.74 1.17 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.53-2.53-.29-5.19-1.27-5.19-5.63 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.13 1.17.91-.25 1.88-.38 2.85-.38.97 0 1.94.13 2.85.38 2.17-1.48 3.13-1.17 3.13-1.17.62 1.57.23 2.73.11 3.02.73.8 1.17 1.82 1.17 3.06 0 4.37-2.66 5.34-5.2 5.62.41.36.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.79.55A11.02 11.02 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5Z" />
        </svg>
        {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 py-3 text-xs font-semibold uppercase tracking-widest text-white outline outline-2 outline-offset-[-3px] outline-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:outline-white sm:px-10 sm:py-3.5 sm:text-sm ${className}`}
      style={{
        background: "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
        boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 26px rgba(190,76,0,0.55), 4px 4px 12px #7721B1 inset")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset")}
      {...rest}
    >
      {label}
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 flex-shrink-0 fill-none stroke-current stroke-2 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      >
        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}