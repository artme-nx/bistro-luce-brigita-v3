import { MapPin, Phone, Clock, AtSign, Share2 } from "lucide-react";
import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative mt-8 border-t-[3px] border-foreground bg-foreground text-background">
      <div className="h-4 w-full sprocket-rail-x md:h-5" style={{ backgroundColor: "var(--foreground)" }} />
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-background/25 pb-6">
          <div>
            <span className="label text-background/60">Scena 07 — Kraj</span>
            <h2 className="font-display text-4xl italic tracking-tight md:text-6xl">The End.</h2>
          </div>
          <span className="label text-background/60">Fade to black — do sutra u 12h</span>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="label mb-3 text-background/60">Adresa</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2 font-display text-lg leading-snug hover:text-accent-morning-dim"
            >
              <MapPin className="mt-1 h-4 w-4 shrink-0" />
              {site.address}
              <br />
              Riva, Šibenik
            </a>
          </div>
          <div>
            <p className="label mb-3 text-background/60">Radno vrijeme</p>
            <p className="flex items-start gap-2 font-display text-lg leading-snug">
              <Clock className="mt-1 h-4 w-4 shrink-0" />
              {site.hours}
            </p>
          </div>
          <div>
            <p className="label mb-3 text-background/60">Kontakt</p>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="mb-2 flex items-center gap-2 font-display text-lg hover:text-accent-morning-dim"
            >
              <Phone className="h-4 w-4 shrink-0" /> {site.phone}
            </a>
            <div className="mt-3 flex gap-3">
              <a
                href="https://www.instagram.com/bistroluceibrigita/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-background/40 hover:bg-background hover:text-foreground"
              >
                <AtSign className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/p/Bistro-Luce-Brigita-100069314746670/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-background/40 hover:bg-background hover:text-foreground"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-background/20 pt-6 text-background/50 md:flex-row md:items-center md:justify-between">
          <p className="label">© {new Date().getFullYear()} Bistro Luce &amp; Brigita · Šibenik</p>
          <p className="label">Snimljeno na rivi · 22000 Šibenik · Hrvatska</p>
        </div>
      </div>
    </footer>
  );
}
