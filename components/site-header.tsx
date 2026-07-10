"use client";

import { useState } from "react";
import { Film, Menu, X, Phone } from "lucide-react";
import { site } from "@/lib/content";

const SCENES = [
  { href: "#scena-01-jutro", label: "Jutro" },
  { href: "#scena-02-prica", label: "Priča" },
  { href: "#scena-03-rucak", label: "Ručak" },
  { href: "#scena-04-zlatni-sat", label: "Zlatni sat" },
  { href: "#scena-05-kritike", label: "Kritike" },
  { href: "#scena-06-galerija", label: "Galerija" },
  { href: "#scena-07-kraj", label: "Kontakt" },
];

// NOTE: the mobile nav panel below is a SIBLING of <header>, not a child of it.
// A previous project shipped a bug where a backdrop-blur on <header> created a
// containing block that trapped the fixed-position mobile nav underneath it.
// Keeping them as siblings in the DOM avoids that trap entirely.
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-[3px] border-foreground bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-foreground bg-foreground text-background">
              <Film className="h-4.5 w-4.5" strokeWidth={2} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-semibold tracking-tight md:text-lg">
                Luce &amp; Brigita
              </span>
              <span className="label text-muted-foreground">Bistro · {site.city}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {SCENES.map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="label text-foreground/80 transition-colors hover:text-accent-lunch"
              >
                {s.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="label hidden items-center gap-2 rounded-full border-2 border-foreground bg-foreground px-4 py-2 text-background transition-colors hover:bg-accent-lunch hover:border-accent-lunch md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" /> Nazovi
            </a>
            <button
              type="button"
              aria-label={open ? "Zatvori izbornik" : "Otvori izbornik"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Sibling of <header>, fixed to viewport, unaffected by header's backdrop-blur containing block. */}
      <nav
        id="mobile-nav"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex flex-col bg-background transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between border-b-[3px] border-foreground px-5 py-3">
          <span className="label">Scene / Navigacija</span>
          <button
            type="button"
            aria-label="Zatvori izbornik"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="relative flex flex-1 flex-col justify-center px-8 py-8">
          <div className="absolute inset-y-0 left-2 w-4 sprocket-rail-y md:left-6" />
          <div className="absolute inset-y-0 right-2 w-4 sprocket-rail-y md:right-6" />
          <div className="mx-6 rounded-[1.5rem] border-[3px] border-foreground bg-background px-6 py-8 md:mx-14">
            {SCENES.map((s, i) => (
              <a
                key={s.href}
                href={s.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 border-b border-border py-4 font-display text-2xl last:border-none"
              >
                <span className="label text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                {s.label}
              </a>
            ))}
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="label mt-6 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-foreground px-5 py-3 text-background"
            >
              <Phone className="h-3.5 w-3.5" /> {site.phone}
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
