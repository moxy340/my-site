import { useId } from "react";

/* ------------------------------------------------------------------ */
/* Kells Coffee Roasters — vector decor kit                            */
/* Pure SVG + CSS, no external images, no extra dependencies.          */
/* Palette: parchment #FAF5EE / #F3E9DC, espresso #2C1A12,             */
/*          caramel #C88A55, terracotta #9E472A                        */
/* ------------------------------------------------------------------ */

type DecorProps = { className?: string };

/* ---------------------------- Keyframes ---------------------------- */
/* Render once near the root (see page.tsx). Animations are disabled   */
/* automatically when the visitor prefers reduced motion.              */

export function DecorStyles() {
  return (
    <style>{`
@keyframes kcr-float {
  0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
  50% { transform: translate3d(0, -12px, 0) rotate(5deg); }
}
@keyframes kcr-steam {
  0% { transform: translateY(8px); opacity: 0; }
  30% { opacity: 1; }
  100% { transform: translateY(-10px); opacity: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .kcr-float { animation: kcr-float 10s ease-in-out infinite; }
  .kcr-steam { animation: kcr-steam 5s ease-in-out infinite; }
}
`}</style>
  );
}

/* ------------------------------ Bean ------------------------------- */

/** Bean body with a hollowed-out S-shaped groove (drawn in a 80×100 box). */
function BeanShape({ maskId }: { maskId: string }) {
  return (
    <>
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="80"
        height="100"
      >
        <rect width="80" height="100" fill="white" />
        <path
          d="M40 14C62 30 18 40 40 54S62 78 40 88"
          stroke="black"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </mask>
      <ellipse
        cx="40"
        cy="50"
        rx="31"
        ry="44"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </>
  );
}

/** A single coffee bean. Colour comes from `currentColor`. */
export function CoffeeBean({ className = "" }: DecorProps) {
  const maskId = `bean-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="0 0 80 100"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <BeanShape maskId={maskId} />
    </svg>
  );
}

type FloatingBeanProps = DecorProps & {
  /** Static rotation in degrees. */
  rotate?: number;
  /** Float cycle length in seconds. */
  duration?: number;
  /** Animation delay in seconds (use negative values to desync beans). */
  delay?: number;
};

/**
 * A bean that slowly levitates. Position, size, colour and opacity
 * come from `className`, e.g.
 * "absolute -left-6 top-10 size-24 text-[#2C1A12] opacity-[0.12]".
 */
export function FloatingBean({
  className = "",
  rotate = 0,
  duration = 10,
  delay = 0,
}: FloatingBeanProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <span
        className="kcr-float block size-full"
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      >
        <CoffeeBean className="size-full" />
      </span>
    </span>
  );
}

/* ------------------------------ Branch ----------------------------- */

const leaves: { x: number; y: number; angle: number; scale: number }[] = [
  { x: 40, y: 150, angle: -25, scale: 0.8 },
  { x: 42, y: 148, angle: -155, scale: 0.75 },
  { x: 64, y: 112, angle: -10, scale: 0.85 },
  { x: 66, y: 110, angle: -135, scale: 0.8 },
  { x: 94, y: 72, angle: -35, scale: 0.8 },
  { x: 96, y: 70, angle: -118, scale: 0.75 },
  { x: 128, y: 24, angle: -70, scale: 0.7 },
];

/** A coffee-tree sprig with leaves and a few cherries. */
export function CoffeeBranch({ className = "" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 160 200"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 192C40 132 72 90 132 18"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {leaves.map((leaf, i) => (
        <g
          key={i}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.scale})`}
        >
          <path
            d="M0 0C14-15 42-15 60 0C42 15 14 15 0 0Z"
            fill="currentColor"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M2 0H52"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx="58" cy="126" r="5.5" fill="currentColor" />
      <circle cx="68" cy="132" r="5" fill="currentColor" />
      <circle cx="88" cy="88" r="5" fill="currentColor" />
      <circle cx="97" cy="94" r="4.5" fill="currentColor" />
    </svg>
  );
}

/* ------------------------------ Steam ------------------------------ */

const steamLines = [
  { d: "M14 96C2 78 26 64 14 46S26 14 14 2", delay: 0 },
  { d: "M40 90C28 72 52 58 40 40S52 10 40 0", delay: -1.6 },
  { d: "M66 96C54 78 78 64 66 46S78 14 66 2", delay: -3.2 },
];

/** Three lazy rising steam lines. */
export function CoffeeSteam({ className = "" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 80 100"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {steamLines.map((line) => (
        <path
          key={line.d}
          d={line.d}
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="kcr-steam"
          style={{ animationDelay: `${line.delay}s` }}
        />
      ))}
    </svg>
  );
}

/* ------------------------- Roastery stamp -------------------------- */

/** Round roaster's stamp with a slightly rough, inked edge. */
export function RoasteryStamp({ className = "" }: DecorProps) {
  const uid = useId().replace(/:/g, "");
  const ringId = `stamp-ring-${uid}`;
  const roughId = `stamp-rough-${uid}`;
  const beanId = `stamp-bean-${uid}`;

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <path
          id={ringId}
          d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1-140 0"
        />
        <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
        </filter>
      </defs>

      <g filter={`url(#${roughId})`} stroke="currentColor">
        <circle cx="100" cy="100" r="94" strokeWidth="2.5" />
        <circle cx="100" cy="100" r="88" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="100" cy="100" r="61" strokeWidth="1.5" />

        <text
          fill="currentColor"
          stroke="none"
          fontSize="13"
          fontWeight="600"
          className="font-display"
        >
          <textPath
            href={`#${ringId}`}
            textLength="436"
            lengthAdjust="spacing"
          >
            KELLS COFFEE ROASTERS · SMALL BATCH · CO. MEATH ·
          </textPath>
        </text>

        <g
          transform="translate(100 86) rotate(30) scale(0.55) translate(-40 -50)"
          stroke="none"
        >
          <BeanShape maskId={beanId} />
        </g>

        <text
          x="100"
          y="140"
          textAnchor="middle"
          fontSize="11"
          fontStyle="italic"
          fill="currentColor"
          stroke="none"
          className="font-display"
        >
          Hand roasted
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------ Divider ---------------------------- */

/** Thin line with a small bean in the middle. Pass the section colour as `className`. */
export function BeanDivider({ className = "" }: DecorProps) {
  return (
    <div
      aria-hidden="true"
      className={`px-5 py-6 sm:px-8 sm:py-8 ${className}`}
    >
      <div className="mx-auto flex max-w-3xl items-center gap-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C88A55]/70" />
        <span className="size-1 rounded-full bg-[#C88A55]/70" />
        <CoffeeBean className="size-6 shrink-0 rotate-[35deg] text-[#9E472A]" />
        <span className="size-1 rounded-full bg-[#C88A55]/70" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C88A55]/70" />
      </div>
    </div>
  );
}

/* ------------------------------ Hero decor ------------------------- */

/**
 * Drop-in backdrop for the Hero. Place it right after <Hero /> inside a
 * `relative` wrapper (see page.tsx). Caramel tint works on light and dark heroes.
 */
export function HeroDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <FloatingBean
        className="absolute -left-6 top-10 size-24 text-[#C88A55] opacity-[0.14]"
        rotate={-25}
        duration={11}
        delay={-2}
      />
      <FloatingBean
        className="absolute right-[6%] top-16 hidden size-14 text-[#C88A55] opacity-[0.15] sm:block"
        rotate={35}
        duration={8}
        delay={-5}
      />
      <FloatingBean
        className="absolute bottom-10 left-[8%] size-12 text-[#C88A55] opacity-[0.12]"
        rotate={70}
        duration={9}
        delay={-1}
      />
      <FloatingBean
        className="absolute -bottom-6 -right-8 size-32 text-[#C88A55] opacity-[0.12]"
        rotate={-50}
        duration={13}
        delay={-7}
      />
      <CoffeeBranch className="absolute right-0 top-1/3 hidden h-56 w-44 text-[#C88A55] opacity-[0.12] lg:block" />
      <CoffeeSteam className="absolute left-[12%] top-1/3 hidden h-24 w-20 text-[#C88A55] opacity-[0.14] md:block" />
    </div>
  );
}

/* ------------------------------ Grain ------------------------------ */

const grainSvg =
  "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>" +
  "<filter id='n' x='0' y='0' width='100%' height='100%'>" +
  "<feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/>" +
  "<feColorMatrix values='0 0 0 0 0.17  0 0 0 0 0.10  0 0 0 0 0.07  1.4 0 0 0 -0.35'/>" +
  "</filter>" +
  "<rect width='100%' height='100%' filter='url(#n)'/></svg>";

/** Fixed, click-through kraft-paper grain over the whole page. */
export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.07]"
      style={{
        backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(grainSvg)}")`,
        backgroundSize: "220px 220px",
      }}
    />
  );
}
