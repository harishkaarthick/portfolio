import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";

// Pre-created at module scope (not during render) so FadeIn can render as
// different elements without violating the "no components created during
// render" rule. Add more tags here if a future section needs one.
const MOTION_TAGS = {
  div: motion.div,
  nav: motion.nav,
  section: motion.section,
  h1: motion.h1,
  h2: motion.h2,
  p: motion.p,
  span: motion.span,
} as const;

type MotionTag = keyof typeof MOTION_TAGS;

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  as?: MotionTag;
}

/**
 * Reveals its children once they scroll into view.
 * Picks a pre-created motion component so it can render as any supported
 * element type (div, nav, h1...) while keeping a single, consistent reveal
 * animation across the page.
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = "",
  style,
  as = "div",
}: FadeInProps) {
  const MotionEl = MOTION_TAGS[as];

  return (
    <MotionEl
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionEl>
  );
}
