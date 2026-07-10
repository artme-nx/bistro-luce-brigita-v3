import Image from "next/image";
import { cn } from "@/lib/utils";

interface StoryboardPanelProps {
  src: string;
  alt: string;
  shot: string;
  caption: string;
  className?: string;
  priority?: boolean;
}

/**
 * A single storyboard panel: sprocket rail across the TOP edge (horizontal
 * filmstrip direction, as a contrast to the page's vertical scroll), a shot
 * label like a director's storyboard card ("01A · INT. TRŽNICA — 07:00"),
 * then the image itself framed like a movie still.
 */
export function StoryboardPanel({ src, alt, shot, caption, className, priority }: StoryboardPanelProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border-[3px] border-foreground bg-background",
        className,
      )}
    >
      <div className="h-3 w-full sprocket-rail-x md:h-3.5" />
      <div className="label flex items-center justify-between px-4 py-2">
        <span>{shot}</span>
        <span className="text-muted-foreground">35MM</span>
      </div>
      <div className="relative aspect-[4/3] w-full border-y-[3px] border-foreground">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 480px, 100vw"
          className="object-cover"
        />
      </div>
      <figcaption className="px-4 py-3 font-display text-sm italic text-muted-foreground md:text-base">
        {caption}
      </figcaption>
      <div className="h-3 w-full sprocket-rail-x md:h-3.5" />
    </figure>
  );
}
