"use client";

import { useEffect, useRef, useState } from "react";
import { Clapperboard } from "lucide-react";

interface Scene {
  id: string;
  label: string;
}

interface SceneCounterProps {
  scenes: Scene[];
}

/**
 * A fixed "footage counter" reminiscent of a film projector/editing bay —
 * ticks over to the scene currently in the gate as you scroll, reinforcing
 * the film-reel metaphor without relying on any hidden-by-default CSS.
 */
export function SceneCounter({ scenes }: SceneCounterProps) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = scenes
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = targets.findIndex((t) => t === visible.target);
          if (idx !== -1) setActive(idx);
        }
      },
      { threshold: [0.15, 0.35, 0.6], rootMargin: "-15% 0px -55% 0px" },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [scenes]);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed bottom-4 right-4 z-30 hidden select-none items-center gap-2 rounded-full border-2 border-foreground bg-background/95 px-4 py-2 shadow-[0_6px_0_0_var(--foreground)] backdrop-blur md:flex"
      aria-hidden="true"
    >
      <Clapperboard className="h-3.5 w-3.5" />
      <span className="label">
        {String(active + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}
      </span>
      <span className="label text-muted-foreground">{scenes[active]?.label}</span>
    </div>
  );
}
