import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface CharProps {
  ch: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function Char({ ch, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      {/* invisible placeholder keeps layout/width stable */}
      <span className="invisible">{ch}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {ch}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Reveals a paragraph character-by-character as the reader scrolls past it,
 * each character fading from 20% to full opacity based on its position in
 * the string relative to the section's scroll progress.
 */
export default function AnimatedText({ text, className = "", style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = text.split(" ");
  const totalChars = text.length;

  // Precompute each word's starting character index (including the space
  // after every word but the last) without mutating state during render.
  const wordStarts = words.reduce<number[]>((acc, _word, i) => {
    const prev = i === 0 ? 0 : acc[i - 1] + words[i - 1].length + 1;
    acc.push(prev);
    return acc;
  }, []);

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wordIndex) => {
        const wordStart = wordStarts[wordIndex];
        const chars = word.split("").map((ch, ci) => {
          const idx = wordStart + ci;
          const start = idx / totalChars;
          const end = (idx + 1) / totalChars;
          return <Char key={ci} ch={ch} progress={scrollYProgress} range={[start, end]} />;
        });

        const isLastWord = wordIndex === words.length - 1;

        return (
          <Fragment key={wordIndex}>
            <span className="inline-block whitespace-nowrap">{chars}</span>
            {!isLastWord ? " " : ""}
          </Fragment>
        );
      })}
    </p>
  );
}