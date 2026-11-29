import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-emerald text-cream"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 12% 0%, rgba(176,122,69,0.38), transparent 46%), radial-gradient(ellipse at 90% 90%, rgba(244,239,228,0.08), transparent 42%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-40 lg:block"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, transparent 0 14px, rgba(244,239,228,0.04) 14px 15px)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-12 hidden -translate-y-1/2 xl:block"
      >
        <div className="grid size-64 place-items-center rounded-full border border-cream/15">
          <div className="grid size-48 place-items-center rounded-full border border-wood/70 text-center">
            <p className="font-display text-4xl text-cream">Est.</p>
            <p className="mt-1 text-[0.7rem] tracking-[0.32em] text-wood uppercase">
              Kells
            </p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pt-32 pb-16 sm:px-8 sm:pb-20 lg:justify-center lg:pt-28">
        <p className="rise text-xs font-medium tracking-[0.28em] text-wood uppercase">
          Kells · County Meath
        </p>
        <h1 className="rise rise-d1 mt-5 max-w-3xl font-display text-[2.7rem] leading-[1.05] font-medium tracking-tight sm:text-6xl lg:text-7xl">
          The quiet luxury of a well-made cup.
        </h1>
        <p className="rise rise-d2 mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
          Single-origin coffee and morning pastries, roasted and baked on
          Market Street. A neighbourhood room for unhurried mornings in the
          heart of Kells.
        </p>
        <div className="rise rise-d3 mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#menu"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-wood-deep px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition duration-300 motion-safe:hover:-translate-y-0.5 hover:bg-wood"
          >
            View Menu
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#visit"
            className="inline-flex items-center justify-center rounded-full border border-cream/25 px-6 py-3.5 text-sm tracking-wide text-cream transition duration-300 hover:border-cream/60 hover:bg-cream/8"
          >
            Find us in Kells
          </a>
        </div>
      </div>
    </section>
  );
}
