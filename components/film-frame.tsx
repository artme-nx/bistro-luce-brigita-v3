import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "morning" | "lunch" | "evening";

const TONE_BG: Record<Tone, string> = {
  neutral: "bg-card",
  morning: "bg-[color-mix(in_srgb,var(--accent-morning-dim)_28%,var(--card))]",
  lunch: "bg-[color-mix(in_srgb,var(--accent-lunch-dim)_22%,var(--card))]",
  evening: "bg-[color-mix(in_srgb,var(--accent-evening-dim)_26%,var(--card))]",
};

interface FilmFrameProps {
  id?: string;
  number: string;
  slate: string;
  timecode?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

/**
 * A single storyboard "frame": rounded film-stock border, sprocket-hole
 * rails along both vertical edges, and a slate/kicker bar up top
 * ("SCENE 04 — ZLATNI SAT · 19:30h") like a physical shot-list card.
 */
export function FilmFrame({
  id,
  number,
  slate,
  timecode,
  tone = "neutral",
  children,
  className,
}: FilmFrameProps) {
  return (
    <section
      id={id}
      className={cn("relative mx-auto my-12 max-w-6xl scroll-mt-24 px-3 md:my-20 md:px-6", className)}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[var(--radius-frame)] border-[3px] border-foreground",
          TONE_BG[tone],
        )}
      >
        <div className="absolute inset-y-0 left-0 z-10 w-4 sprocket-rail-y md:w-5" />
        <div className="absolute inset-y-0 right-0 z-10 w-4 sprocket-rail-y md:w-5" />

        <div className="relative px-7 pb-10 pt-6 md:px-12 md:pb-16 md:pt-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b-2 border-dashed border-foreground/25 pb-3 md:mb-10">
            <span className="label flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-[0.55rem] text-background md:h-7 md:w-7">
                {number}
              </span>
              SCENE {number}
            </span>
            <span className="label text-muted-foreground">{slate}</span>
            {timecode ? <span className="label text-muted-foreground">{timecode}</span> : null}
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}
