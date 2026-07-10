import Image from "next/image";

interface Frame {
  src: string;
  alt: string;
  code: string;
}

export function ContactSheet({ frames }: { frames: Frame[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {frames.map((f) => (
        <figure
          key={f.code}
          className="group overflow-hidden rounded-xl border-2 border-foreground bg-background"
        >
          <div className="h-2 w-full sprocket-rail-x" />
          <div className="relative aspect-square w-full">
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
              className="object-cover grayscale-[15%] transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.04]"
            />
            <span className="label absolute bottom-1.5 left-1.5 rounded bg-foreground/85 px-1.5 py-0.5 text-background">
              {f.code}
            </span>
          </div>
          <div className="h-2 w-full sprocket-rail-x" />
        </figure>
      ))}
    </div>
  );
}
