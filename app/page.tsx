import { Fish, Coffee, UtensilsCrossed, Sunset, Star, Quote, MapPin, Phone } from "lucide-react";
import { Hero } from "@/components/hero";
import { FilmFrame } from "@/components/film-frame";
import { StoryboardPanel } from "@/components/storyboard-panel";
import { ContactSheet } from "@/components/contact-sheet";
import { Reveal } from "@/components/reveal";
import { SceneCounter } from "@/components/scene-counter";
import { site } from "@/lib/content";

const SCENES = [
  { id: "top", label: "Cold Open" },
  { id: "scena-01-jutro", label: "Jutro" },
  { id: "scena-02-prica", label: "Priča" },
  { id: "scena-03-rucak", label: "Ručak" },
  { id: "scena-04-zlatni-sat", label: "Zlatni sat" },
  { id: "scena-05-kritike", label: "Kritike" },
  { id: "scena-06-galerija", label: "Galerija" },
  { id: "scena-07-kraj", label: "Kraj" },
];

const GALLERY_FRAMES = [
  { src: "https://images.unsplash.com/photo-1719054646676-3b01d2031aa5?w=800&q=75&auto=format&fit=crop", alt: "Dalmatinski stari grad i zvonik (ilustrativno)", code: "06A" },
  { src: "https://images.unsplash.com/photo-1781618757122-d01f6441e758?w=800&q=75&auto=format&fit=crop", alt: "Terasa uz more (ilustrativno)", code: "06B" },
  { src: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=800&q=75&auto=format&fit=crop", alt: "Riba s roštilja", code: "06C" },
  { src: "https://images.unsplash.com/photo-1782066104400-87528bb56e37?w=800&q=75&auto=format&fit=crop", alt: "Stolovi uz more (ilustrativno)", code: "06D" },
  { src: "https://images.unsplash.com/photo-1611464357429-a34ac648a5e9?w=800&q=75&auto=format&fit=crop", alt: "Tjestenina s plodovima mora", code: "06E" },
  { src: "https://images.unsplash.com/photo-1654171570636-f49b786caee5?w=800&q=75&auto=format&fit=crop", alt: "Uske ulice dalmatinskog starog grada (ilustrativno)", code: "06F" },
  { src: "https://images.unsplash.com/photo-1656945764473-6157c129817e?w=800&q=75&auto=format&fit=crop", alt: "Svježa riba pripremljena za posluživanje", code: "06G" },
  { src: "https://images.unsplash.com/photo-1724279840151-be7bc472bc4d?w=800&q=75&auto=format&fit=crop", alt: "Jutarnja tržnica ribom", code: "06H" },
];

export default function Home() {
  return (
    <main className="flex-1 overflow-x-hidden pb-6">
      <Hero />
      <SceneCounter scenes={SCENES} />

      {/* SCENE 01 — JUTRO */}
      <FilmFrame id="scena-01-jutro" number="01" slate="JUTRO · TRŽNICA I PRIPREMA" timecode="07:00h" tone="morning">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <Coffee className="h-6 w-6" strokeWidth={1.75} />
            <h2 className="font-display text-3xl tracking-tight md:text-5xl">Prije nego se otvore vrata</h2>
          </div>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2 md:items-start md:gap-10">
          <Reveal>
            <p className="max-w-md text-base leading-relaxed text-foreground/85 md:text-lg">
              Dan u Bistrou Luce &amp; Brigita počinje na tržnici, ne u kuhinji. Riba dolazi s jutarnjeg
              ulova, povrće je sezonsko i dalmatinsko, a red za konobu na rivi počinje se slagati dok se
              grad tek budi. Bistro radi u srcu Šibenika, na Obali dr. Franje Tuđmana, korak od stare
              gradske jezgre i katedrale sv. Jakova.
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/85 md:text-lg">
              Kava prije smjene, provjera rezervacija, prve pripreme za dnevnu ponudu — kadar koji gost
              nikad ne vidi, a na kojem počiva sve što slijedi.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            <Reveal delay={0.1}>
              <StoryboardPanel
                src="https://images.unsplash.com/photo-1762710526517-8393c1222a78?w=900&q=80&auto=format&fit=crop"
                alt="Svježa riba na jutarnjoj ribljoj tržnici (ilustrativno)"
                shot="01A · INT. TRŽNICA — 07:00"
                caption="Ulov dana, biran ujutro."
              />
            </Reveal>
            <Reveal delay={0.2}>
              <StoryboardPanel
                src="https://images.unsplash.com/photo-1551727609-1f89c019b5ca?w=900&q=80&auto=format&fit=crop"
                alt="Jutarnja espresso kava prije otvaranja bistroa"
                shot="01B · INT. ŠANK — 07:20"
                caption="Espresso prije prve smjene."
              />
            </Reveal>
          </div>
        </div>
      </FilmFrame>

      {/* SCENE 02 — PRIČA */}
      <FilmFrame id="scena-02-prica" number="02" slate="PRIČA · OTKAD 1972." tone="neutral">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <Fish className="h-6 w-6" strokeWidth={1.75} />
              <h2 className="font-display text-3xl tracking-tight md:text-5xl">Dva imena iznad vrata</h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-foreground/85 md:text-lg">
              Bistro na ovoj adresi kuha po istoj filozofiji već više od pedeset godina — otkad je
              1972. otvoren pod imenom koje danas nosi dva ženska imena, Luce i Brigita. U Dalmaciji
              konobe i bistroi često nose imena žena koje su ih vodile; koja je točno priča iza ova dva
              imena nismo uspjeli sa sigurnošću potvrditi, ali tradicija i danas živi u kuhinji koju
              vodi obitelj Belamarić.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/85 md:text-lg">
              Ono što stoji potvrđeno: suvremen pristup gastronomiji, ali s toplinom domaće tradicije —
              i priznanje Restaurant Guru za 2023. godinu.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <p className="font-display text-4xl md:text-5xl">1972.</p>
                <p className="label text-muted-foreground">Godina osnutka</p>
              </div>
              <div>
                <p className="font-display text-4xl md:text-5xl">50+</p>
                <p className="label text-muted-foreground">Godina obiteljske tradicije</p>
              </div>
              <div>
                <p className="font-display text-4xl md:text-5xl">2023.</p>
                <p className="label text-muted-foreground">Restaurant Guru priznanje</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <StoryboardPanel
              src="https://images.unsplash.com/photo-1503453776591-b4548af666a2?w=900&q=80&auto=format&fit=crop"
              alt="Ruke kuhara pripremaju jelo u kuhinji"
              shot="02A · INT. KUHINJA — CONT."
              caption="Isti recepti, generacijama."
              className="mx-auto max-w-sm md:max-w-none"
            />
          </Reveal>
        </div>
      </FilmFrame>

      {/* SCENE 03 — RUČAK */}
      <FilmFrame id="scena-03-rucak" number="03" slate="RUČAK · SERVIS U PUNOM ZAMAHU" timecode="13:00h" tone="lunch">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <UtensilsCrossed className="h-6 w-6" strokeWidth={1.75} />
            <h2 className="font-display text-3xl tracking-tight md:text-5xl">Iz mora ravno na tanjur</h2>
          </div>
        </Reveal>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <ul className="space-y-4">
              {[
                ["Rižoto od plodova mora", "gostima najčešće spominjan specijalitet kuće"],
                ["Brancin kože zapečene do hrskavosti", "jednostavno pripremljen, da riba ostane glavna"],
                ["Tuna burger", "moderni odmak od klasike, hvaljen u recenzijama"],
                ["Salata od hobotnice", "hladna predjela s rive, svježa svaki dan"],
                ["Domaća tjestenina s plodovima mora", "gušta konzistencija, dalmatinski začini"],
                ["Salata s biftekom", "za goste koji traže nešto od mesa"],
              ].map(([dish, note]) => (
                <li key={dish} className="border-b border-dashed border-foreground/25 pb-4 last:border-none">
                  <p className="font-display text-xl md:text-2xl">{dish}</p>
                  <p className="label mt-1 text-muted-foreground">{note}</p>
                </li>
              ))}
            </ul>
            <p className="label mt-6 text-muted-foreground">
              Cijene otprilike 20–25 € po osobi · gotovina, kartice, kontaktno plaćanje
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Reveal delay={0.1}>
              <StoryboardPanel
                src="https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=900&q=80&auto=format&fit=crop"
                alt="Tjestenina s plodovima mora poslužena na tanjuru"
                shot="03A · TANJUR — PASTA"
                caption="Tjestenina s plodovima mora."
              />
            </Reveal>
            <Reveal delay={0.2}>
              <StoryboardPanel
                src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900&q=80&auto=format&fit=crop"
                alt="Riba pripremljena na roštilju"
                shot="03B · TANJUR — GRILL"
                caption="Jadranska riba, jednostavno i pošteno."
              />
            </Reveal>
            <Reveal delay={0.3}>
              <StoryboardPanel
                src="https://images.unsplash.com/photo-1598284443905-995dabe870fa?w=900&q=80&auto=format&fit=crop"
                alt="Čaše vina na stolu uz more"
                shot="03C · STOL — VINO"
                caption="Domaće rose uz pogled na rivu."
                className="sm:col-span-2"
              />
            </Reveal>
          </div>
        </div>
      </FilmFrame>

      {/* SCENE 04 — ZLATNI SAT */}
      <FilmFrame id="scena-04-zlatni-sat" number="04" slate="ZLATNI SAT · VEČERA NA RIVI" timecode="19:30h" tone="evening">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <Sunset className="h-6 w-6" strokeWidth={1.75} />
            <h2 className="font-display text-3xl tracking-tight md:text-5xl">Kad sunce padne iza brodova</h2>
          </div>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2 md:items-start md:gap-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:order-2">
            <Reveal delay={0.1}>
              <StoryboardPanel
                src="https://images.unsplash.com/photo-1636334657600-527eb23abe8b?w=900&q=80&auto=format&fit=crop"
                alt="Brodovi u luci u zalasku sunca"
                shot="04A · EXT. LUKA — ZALAZAK"
                caption="Riva se prazni od dnevnog žamora."
              />
            </Reveal>
            <Reveal delay={0.2}>
              <StoryboardPanel
                src="https://images.unsplash.com/photo-1758243488221-693880afc16d?w=900&q=80&auto=format&fit=crop"
                alt="Stolovi na terasi restorana u zlatnom satu"
                shot="04B · EXT. TERASA — 19:30"
                caption="Stolovi uz vodu pune se prvi."
              />
            </Reveal>
          </div>
          <Reveal className="md:order-1">
            <p className="max-w-md text-base leading-relaxed text-foreground/85 md:text-lg">
              Mala, intimna konoba puna karaktera — gosti je tako opisuju, s pogledom prema katedrali
              i uz šibensku rivu. Prostor je kompaktan, pa stolovi uz vodu prvi nestaju čim zlatni sat
              stigne; svratite ranije ako želite mjesto s pogledom.
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-foreground/85 md:text-lg">
              Idealno za obiteljsku večeru ili romantični izlazak — osoblje se ističe po ljubaznosti i
              pažnji, što potvrđuje i niz recenzija gostiju iz cijelog svijeta.
            </p>
          </Reveal>
        </div>
      </FilmFrame>

      {/* SCENE 05 — KRITIKE */}
      <FilmFrame id="scena-05-kritike" number="05" slate="KRITIKE · GLAS PUBLIKE" tone="neutral">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <Star className="h-6 w-6 fill-accent-lunch text-accent-lunch" strokeWidth={1.75} />
            <h2 className="font-display text-3xl tracking-tight md:text-5xl">Ono što kažu gosti</h2>
          </div>
        </Reveal>
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            [site.tripadvisorRating, `TripAdvisor · ${site.tripadvisorCount} recenzija`],
            [site.googleRating, `Google · ${site.googleCount} recenzija`],
            ["#2", "od 95 ribljih restorana u Šibeniku (RestaurantGuru)"],
          ].map(([big, small]) => (
            <div key={small} className="rounded-2xl border-2 border-foreground bg-background px-6 py-5 text-center">
              <p className="font-display text-4xl md:text-5xl">{big}</p>
              <p className="label mt-2 text-muted-foreground">{small}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["“Sublimni rižoto od plodova mora i pogled na katedralu — mali biser na rivi.”", "gost, TripAdvisor"],
            ["“Malen i intiman prostor pun karaktera, savršen za obiteljsku večeru.”", "gost, TripAdvisor"],
            ["“Osoblje izuzetno ljubazno i pažljivo — brzo shvatite zašto je uvijek puno.”", "gost, TripAdvisor"],
          ].map(([quote, author]) => (
            <Reveal key={author + quote.slice(0, 8)}>
              <div className="flex h-full flex-col rounded-2xl border-2 border-foreground bg-background p-6">
                <Quote className="mb-3 h-5 w-5 text-accent-lunch" />
                <p className="flex-1 font-display text-lg italic leading-snug">{quote}</p>
                <p className="label mt-4 text-muted-foreground">{author}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </FilmFrame>

      {/* SCENE 06 — GALERIJA */}
      <FilmFrame id="scena-06-galerija" number="06" slate="GALERIJA · KONTAKT ARAK" tone="morning">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <Fish className="h-6 w-6" strokeWidth={1.75} />
            <h2 className="font-display text-3xl tracking-tight md:text-5xl">Kontakt arak dana</h2>
          </div>
          <p className="mb-8 max-w-2xl text-base leading-relaxed text-foreground/85 md:text-lg">
            Odabrani kadrovi iz svakog dijela dana — od tržnice i grada do tanjura i terase.{" "}
            <span className="text-muted-foreground">(ilustrativne fotografije ambijenta)</span>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactSheet frames={GALLERY_FRAMES} />
        </Reveal>
      </FilmFrame>

      {/* SCENE 07 — KRAJ */}
      <FilmFrame id="scena-07-kraj" number="07" slate="KRAJ · VIDIMO SE NA RIVI" tone="evening">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <h2 className="font-display text-3xl tracking-tight md:text-5xl">
              Sutra, isto vrijeme, <span className="italic">ista riva.</span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-foreground/85 md:text-lg">
              Bistro Luce &amp; Brigita, Obala dr. Franje Tuđmana 10A, Šibenik — otvoreno pon–sub,
              12:00–22:00h. Nedjeljom zatvoreno.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="flex shrink-0 flex-wrap gap-3">
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="label inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-foreground px-6 py-3 text-background transition-colors hover:bg-accent-evening hover:border-accent-evening"
            >
              <Phone className="h-3.5 w-3.5" /> {site.phone}
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`}
              target="_blank"
              rel="noreferrer"
              className="label inline-flex items-center gap-2 rounded-full border-2 border-foreground px-6 py-3 transition-colors hover:bg-foreground hover:text-background"
            >
              <MapPin className="h-3.5 w-3.5" /> Ruta do rive
            </a>
          </Reveal>
        </div>
      </FilmFrame>
    </main>
  );
}
