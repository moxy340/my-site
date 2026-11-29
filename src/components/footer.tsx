import { Clock, MapPin, Navigation } from "lucide-react";

const hours = [
  { days: "Monday – Friday", time: "7:30 – 17:30" },
  { days: "Saturday", time: "8:00 – 17:00" },
  { days: "Sunday", time: "9:00 – 15:30" },
];

const mapsHref =
  "https://www.google.com/maps/search/?api=1&query=14+Market+Street+Kells+County+Meath";

export function Footer() {
  return (
    <footer id="visit" className="bg-cream px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 border-t border-wood/30 pt-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl text-emerald">Kells Coffee Roasters</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            A small roastery and café on Market Street, pouring for the town
            since first light.
          </p>
        </div>

        <div>
          <p className="flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-wood-deep uppercase">
            <MapPin className="size-4" aria-hidden="true" />
            Address
          </p>
          <address className="mt-4 text-base leading-relaxed text-ink not-italic">
            14 Market Street
            <br />
            Kells, Co. Meath
            <br />
            Ireland
          </address>
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald px-5 py-3 text-sm font-medium text-cream transition duration-300 motion-safe:hover:-translate-y-0.5 hover:bg-emerald-mid"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Get Directions
          </a>
        </div>

        <div>
          <p className="flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-wood-deep uppercase">
            <Clock className="size-4" aria-hidden="true" />
            Opening hours
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            {hours.map((row) => (
              <li key={row.days} className="flex items-baseline justify-between gap-6">
                <span className="text-muted">{row.days}</span>
                <span className="text-ink tabular-nums">{row.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-14 max-w-6xl text-xs tracking-wide text-muted">
        © 2026 Kells Coffee Roasters. All rights reserved.
      </p>
    </footer>
  );
}
