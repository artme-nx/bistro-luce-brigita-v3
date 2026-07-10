"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Progressive-enhancement reveal. Content is fully visible by default in
 * markup/CSS (no `.reveal { opacity: 0 }` hide-by-default rule) — GSAP only
 * sets the "from" state at runtime, right before animating to the resting
 * state, so nothing ever disappears if JS is slow, blocked, or disabled.
 */
export function Reveal({ children, delay = 0, y = 18, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.fromTo(
            el,
            { opacity: 0, y },
            { opacity: 1, y: 0, duration: 0.9, delay, ease: "power3.out" },
          );
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
