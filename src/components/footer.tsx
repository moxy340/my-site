import { ArrowUp, Clock, Compass, MapPin, Navigation } from "lucide-react";
import { FloatingBean } from "./coffee-decor";

const hours = [
  { days: "Monday – Friday", time: "7:30 – 17:30" },
  { days: "Saturday", time: "8:00 – 17:00" },
  { days: "Sunday", time: "9:00 – 15:30" },
];

const quickLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#book", label: "Book a table" },
  { href: "#stories", label: "Stories" },
];

const mapsHref =
  "https://www.google.com/maps/search/?api=1&query=14+Market+Street+Kells+County+Meath";

export function Footer() {
  return (
    <footer
      id="visit"
      className="relative isolate overflow-hidden bg-espresso text-parchment"
    >
      <div
        aria-hidden="true"
        className="grain-light pointer-events-none absolute inset-0 opacity-[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 0% 0%, rgba(200,125,75,0.16), transparent 45%)",
        }}
      />
      <FloatingBean
        className="absolute top-10 -right-6 size-28 text-caramel opacity-[0.12]"
        rotate={28}
        duration={12}
        delay={-3}
      />
      <FloatingBean
        className="absolute top-1/3 left-[46%] hidden size-12 text-caramel opacity-[0.12] lg:block"
        rotate={-55}
        duration={9}
        delay={-6}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 border-b border-parchment/15 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.7fr]">
          <div>
            <p className="max-w-xs font-display text-2xl leading-snug">
              Pouring for the town since first light.
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-parchment/70">
              A small roastery and café on Market Street, roasting in small
              lots and baking before we open.
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 font-display text-lg text-caramel">
              <MapPin className="size-4" aria-hidden="true" />
              Address
            </p>
            <address className="mt-4 text-base leading-relaxed text-parchment not-italic">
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
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-caramel px-5 py-3 text-sm font-medium text-espresso transition duration-300 hover:bg-caramel-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parchment motion-safe:hover:-translate-y-0.5"
            >
              <Navigation className="size-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>

          <div>
            <p className="flex items-center gap-2 font-display text-lg text-caramel">
              <Clock className="size-4" aria-hidden="true" />
              Opening hours
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {hours.map((row) => (
                <li
                  key={row.days}
                  className="flex items-baseline justify-between gap-6 border-b border-dotted border-parchment/20 pb-3 last:border-b-0"
                >
                  <span className="text-parchment/70">{row.days}</span>
                  <span className="text-parchment tabular-nums">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className="flex items-center gap-2 font-display text-lg text-caramel">
              <Compass className="size-4" aria-hidden="true" />
              Quick links
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-parchment/80 transition-colors duration-300 hover:text-caramel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#top"
                  className="inline-flex items-center gap-1.5 text-parchment/80 transition-colors duration-300 hover:text-caramel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
                >
                  Back to top
                  <ArrowUp className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Full-width wordmark; sized in vw so it always fits on one line */}
      <p className="relative z-10 overflow-hidden px-3 pt-10 text-center font-display text-[8vw] leading-[0.95] font-medium tracking-tight whitespace-nowrap text-caramel select-none sm:pt-14">
        Kells Coffee Roasters
      </p>

      <p className="relative z-10 mx-auto max-w-6xl px-5 py-8 text-xs tracking-wide text-parchment/60 sm:px-8">
        © 2026 Kells Coffee Roasters. All rights reserved.
      </p>
    </footer>
  );
}
