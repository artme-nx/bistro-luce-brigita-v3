import Image from "next/image";
import { Star, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-6xl px-3 pt-6 md:px-6 md:pt-10">
      <div className="relative overflow-hidden rounded-[var(--radius-frame)] border-[3px] border-foreground">
        <div className="absolute inset-y-0 left-0 z-20 w-4 sprocket-rail-y md:w-5" />
        <div className="absolute inset-y-0 right-0 z-20 w-4 sprocket-rail-y md:w-5" />

        <div className="relative aspect-[3/4] w-full sm:aspect-[16/10] md:aspect-[21/9]">
          <Image
            src="https://images.unsplash.com/photo-1746971078871-13183bd1fe01?w=1800&q=80&auto=format&fit=crop"
            alt="Ilustrativni prizor: terasa uz more u zlatnom satu"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(27,20,12,0.88), rgba(27,20,12,0.35) 45%, rgba(27,20,12,0.15) 65%, rgba(27,20,12,0.55) 100%)",
            }}
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 text-[#FAF4E6] md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="label rounded-full border border-[#FAF4E6]/50 px-3 py-1">
                Scene 00 — Cold Open
              </span>
              <span className="label rounded-full border border-[#FAF4E6]/50 px-3 py-1">
                Šibenik · Riva · 22000
              </span>
            </div>

            <div className="max-w-3xl">
              <p className="label mb-3 text-[#F5CE85]">Jedan dan na rivi — obiteljski bistro od 1972.</p>
              <h1 className="font-display text-[length:var(--hero-title-size)] leading-[var(--hero-title-leading)] tracking-tight">
                Bistro <span className="italic text-[#F5CE85]">Luce</span> &amp;{" "}
                <span className="italic text-[#F5CE85]">Brigita</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF4E6]/90 md:text-lg">
                Svjež jadranski ulov, domaći recepti i pogled na katedralu s prve linije šibenske rive —
                priča ispričana kadar po kadar, od jutarnje tržnice do večere u zlatnom satu.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="label inline-flex items-center gap-2 rounded-full border-2 border-[#FAF4E6] bg-[#FAF4E6] px-6 py-3 text-[#1B140C] transition-colors hover:bg-[#F5CE85] hover:border-[#F5CE85]"
                >
                  <Phone className="h-3.5 w-3.5" /> Rezerviraj stol
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="label inline-flex items-center gap-2 rounded-full border-2 border-[#FAF4E6]/70 px-6 py-3 transition-colors hover:border-[#FAF4E6]"
                >
                  <MapPin className="h-3.5 w-3.5" /> Obala Tuđmana 10A
                </a>
                <span className="label inline-flex items-center gap-1.5 text-[#FAF4E6]/90">
                  <Star className="h-3.5 w-3.5 fill-[#F5CE85] text-[#F5CE85]" />
                  {site.tripadvisorRating}/5 · {site.tripadvisorCount} recenzija (TripAdvisor)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
