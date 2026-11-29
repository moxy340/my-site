import { Coffee, Croissant } from "lucide-react";
import { Reveal } from "./reveal";

const items = [
  {
    name: "Market Street Espresso",
    detail: "A short, syrupy shot of our house blend.",
    price: "€3.20",
    kind: "coffee" as const,
  },
  {
    name: "Kells Flat White",
    detail: "Silky milk poured over a double ristretto.",
    price: "€3.90",
    kind: "coffee" as const,
  },
  {
    name: "Boyne Pour-Over",
    detail: "Single origin, brewed to order in small batches.",
    price: "€4.40",
    kind: "coffee" as const,
  },
  {
    name: "Brown-Butter Scone",
    detail: "Warm, with cultured butter and blackcurrant jam.",
    price: "€3.60",
    kind: "pastry" as const,
  },
  {
    name: "Almond Croissant",
    detail: "Laminated overnight and filled with almond cream.",
    price: "€4.20",
    kind: "pastry" as const,
  },
  {
    name: "Dark Rye Brownie",
    detail: "Seventy-percent chocolate, finished with sea salt.",
    price: "€4.00",
    kind: "pastry" as const,
  },
];

export function Menu() {
  return (
    <section id="menu" className="bg-cream px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.28em] text-wood-deep uppercase">
            The counter
          </p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl tracking-tight text-emerald sm:text-5xl">
              Coffee & pastries
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Roasted in small lots and baked before opening. Prices in euro.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 divide-y divide-wood/25 border-y border-wood/25">
          {items.map((item, index) => {
            const Icon = item.kind === "coffee" ? Coffee : Croissant;
            return (
              <Reveal key={item.name} delay={index * 60}>
                <article className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 transition duration-300 hover:bg-cream-deep/70 sm:gap-6 sm:px-3">
                  <span className="grid size-11 place-items-center rounded-full bg-emerald/10 text-emerald transition duration-300 group-hover:bg-emerald group-hover:text-cream">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-ink sm:text-2xl">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{item.detail}</p>
                  </div>
                  <p className="font-display text-xl text-emerald tabular-nums sm:text-2xl">
                    {item.price}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
