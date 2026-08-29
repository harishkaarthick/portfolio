import type { ComponentPropsWithoutRef } from "react";

interface ContactButtonProps extends ComponentPropsWithoutRef<"a"> {
  label?: string;
}

/**
 * The site's primary call to action: a gradient pill that appears wherever
 * a visitor should be invited to get in touch.
 */
export default function ContactButton({
  label = "Contact Me",
  className = "",
  href = "#contact",
  ...rest
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white outline outline-2 outline-offset-[-3px] outline-white transition-opacity duration-200 hover:opacity-90 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      style={{
        background:
          "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
        boxShadow:
          "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
      }}
      {...rest}
    >
      {label}
    </a>
  );
}