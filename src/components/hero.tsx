import { ArrowDown, CalendarDays, Cherry, Flame, Mountain } from "lucide-react";
import {
  CoffeeBean,
  CoffeeBranch,
  CoffeeSteam,
  RoasteryStamp,
} from "./coffee-decor";

/* ------------------------------------------------------------------ */
/* Content you will want to edit                                       */
/* ------------------------------------------------------------------ */

// Swap these details each week. `roastLevel` runs from 1 (light) to 5 (dark).
const batch = {
  number: "No. 48",
  origin: "Huila, Colombia",
  farm: "Finca La Esperanza · Washed",
  roast: "Medium-light",
  roastLevel: 3,
  altitude: "1,750 m above sea level",
  notes: ["Red apple", "Milk chocolate", "Toasted hazelnut"],
  roasted: "Roasted Tuesday in Kells",
};

const ribbon = [
  "Small batch roasted in Kells",
  "Single origin beans",
  "Artisan bakery",
  "Co. Meath",
];

// Two passes per group keep the loop wider than any screen.
const ribbonRun = [...ribbon, ...ribbon];

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function BatchLabel() {
  return (
    <div className="rise rise-d3 mx-auto w-full max-w-sm lg:mr-2 lg:ml-auto">
      <div className="relative mt-10 rotate-2 lg:mt-12">
        {/* String and punched hole */}
        <svg
          viewBox="0 0 96 64"
          aria-hidden="true"
          className="absolute -top-12 left-1/2 h-16 w-24 -translate-x-1/2"
          fill="none"
        >
          <path
            d="M4 0C30 40 44 54 48 60M92 0C66 40 52 54 48 60"
            stroke="#C87D4B"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span
          aria-hidden="true"
          className="absolute top-1 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full bg-espresso ring-2 ring-kraft-deep"
        />

        <aside
          aria-labelledby="batch-title"
          className="relative rounded-[1.75rem] bg-kraft px-7 pt-12 pb-7 text-espresso shadow-2xl shadow-black/50 before:pointer-events-none before:absolute before:inset-2.5 before:rounded-[1.3rem] before:border before:border-dashed before:border-espresso/25 before:content-['']"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="batch-title"
                className="font-display text-2xl leading-tight"
              >
                Batch of the Week
              </h2>
              <p className="mt-1 text-sm text-espresso/65">{batch.farm}</p>
            </div>
            <p className="shrink-0 rounded-full border border-espresso/30 px-3 py-1 text-xs font-medium tabular-nums">
              {batch.number}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="my-5 border-t border-dotted border-espresso/35"
          />

          <p className="font-display text-4xl leading-none">{batch.origin}</p>

          <dl className="mt-6 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Flame
                className="mt-0.5 size-4 shrink-0 text-terracotta"
                aria-hidden="true"
              />
              <div>
                <dt className="text-espresso/60">Roast profile</dt>
                <dd className="mt-1 flex items-center gap-3 font-medium">
                  {batch.roast}
                  <span
                    role="img"
                    aria-label={`Roast level ${batch.roastLevel} of 5`}
                    className="flex items-center gap-1.5"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`size-2.5 rounded-full border ${
                          i < batch.roastLevel
                            ? "border-terracotta bg-terracotta"
                            : "border-espresso/35"
                        }`}
                      />
                    ))}
                  </span>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mountain
                className="mt-0.5 size-4 shrink-0 text-terracotta"
                aria-hidden="true"
              />
              <div>
                <dt className="text-espresso/60">Grown at</dt>
                <dd className="mt-1 font-medium">{batch.altitude}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Cherry
                className="mt-0.5 size-4 shrink-0 text-terracotta"
                aria-hidden="true"
              />
              <div>
                <dt className="text-espresso/60">Tasting notes</dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  {batch.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border border-caramel/70 bg-parchment/70 px-3 py-1 text-xs font-medium"
                    >
                      {note}
                    </span>
                  ))}
                </dd>
              </div>
            </div>
          </dl>

          <div
            aria-hidden="true"
            className="mt-6 border-t border-dotted border-espresso/35"
          />
          <p className="mt-4 max-w-[10rem] font-display text-sm italic text-espresso/70">
            {batch.roasted}
          </p>

          <RoasteryStamp className="pointer-events-none absolute right-4 bottom-4 size-20 -rotate-12 text-terracotta opacity-75" />
        </aside>
      </div>
    </div>
  );
}

function Ribbon() {
  return (
    <div className="relative z-10 overflow-hidden bg-caramel py-4 text-espresso">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-1.5 border-t border-dashed border-espresso/35"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-1.5 border-t border-dashed border-espresso/35"
      />

      <p className="sr-only">{ribbon.join(" • ")}</p>

      <div aria-hidden="true" className="marquee-track flex w-max">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            {ribbonRun.map((text, i) => (
              <span key={i} className="flex items-center">
                <span className="px-6 text-sm font-medium tracking-[0.24em] uppercase">
                  {text}
                </span>
                <span className="text-espresso/60">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-parchment"
    >
      {/* Warm light and paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 10% 0%, rgba(200,125,75,0.30), transparent 48%), radial-gradient(ellipse at 92% 95%, rgba(200,125,75,0.14), transparent 45%)",
        }}
      />
      <div
        aria-hidden="true"
        className="grain-light pointer-events-none absolute inset-0 opacity-[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-40 lg:block"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, transparent 0 14px, rgba(246,239,230,0.04) 14px 15px)",
        }}
      />

      {/* Steam rising towards the label, and a sprig in the lower corner */}
      <CoffeeSteam className="pointer-events-none absolute top-24 right-[22%] hidden h-28 w-20 text-caramel opacity-[0.16] lg:block" />
      <CoffeeBranch className="pointer-events-none absolute bottom-28 -left-6 hidden h-60 w-48 -rotate-6 text-caramel opacity-[0.10] xl:block" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 pt-32 pb-14 sm:px-8 lg:pt-28">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
          <div>
            <p className="rise inline-flex items-center gap-2.5 rounded-full border border-caramel/50 bg-caramel/10 py-2 pr-4 pl-3 text-xs font-medium tracking-[0.22em] text-caramel-soft uppercase">
              <CoffeeBean className="size-3.5 rotate-[30deg]" />
              Est. in Kells, Co. Meath
            </p>
            <h1 className="rise rise-d1 mt-6 max-w-3xl font-display text-[2.9rem] leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl lg:text-[5.25rem]">
              The quiet luxury of a well-made cup.
            </h1>
            <p className="rise rise-d2 mt-7 max-w-xl text-base leading-relaxed text-parchment/80 sm:text-lg">
              Single-origin coffee and morning pastries, roasted and baked on
              Market Street. A neighbourhood room for unhurried mornings in
              the heart of Kells.
            </p>
            <div className="rise rise-d3 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-caramel px-7 py-3.5 text-sm font-medium tracking-wide text-espresso transition duration-300 hover:bg-caramel-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parchment motion-safe:hover:-translate-y-0.5"
              >
                <CalendarDays className="size-4" aria-hidden="true" />
                Book a table
              </a>
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-parchment/35 px-7 py-3.5 text-sm tracking-wide text-parchment transition duration-300 hover:border-parchment hover:bg-parchment/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
              >
                View menu
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <BatchLabel />
        </div>
      </div>

      <Ribbon />
    </section>
  );
}
