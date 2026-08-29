import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Wraps its children so they drift toward the cursor whenever the pointer
 * comes within `padding` pixels of the element's edge, then eases back to
 * rest when the cursor moves away.
 */
export default function Magnet({
  children,
  padding = 100,
  strength = 4,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className = "",
  style,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isActiveRef = useRef(false);
  const [transform, setTransform] = useState("translate3d(0px, 0px, 0px)");
  const [transition, setTransition] = useState(inactiveTransition);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const withinX =
        event.clientX >= rect.left - padding && event.clientX <= rect.right + padding;
      const withinY =
        event.clientY >= rect.top - padding && event.clientY <= rect.bottom + padding;

      if (withinX && withinY) {
        const offsetX = (event.clientX - centerX) / strength;
        const offsetY = (event.clientY - centerY) / strength;
        isActiveRef.current = true;
        setTransition(activeTransition);
        setTransform(`translate3d(${offsetX}px, ${offsetY}px, 0)`);
      } else if (isActiveRef.current) {
        isActiveRef.current = false;
        setTransition(inactiveTransition);
        setTransform("translate3d(0px, 0px, 0px)");
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        transform,
        transition,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}