"use client";

import { Coffee, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#stories", label: "Stories" },
  { href: "#visit", label: "Visit" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "bg-cream/95 shadow-[0_1px_0_rgba(26,20,16,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className={`flex items-center gap-2.5 font-display text-lg tracking-tight transition-colors ${
            solid ? "text-emerald" : "text-cream"
          }`}
          onClick={() => setOpen(false)}
        >
          <span
            className={`grid size-9 place-items-center rounded-full border transition-colors ${
              solid
                ? "border-emerald/20 bg-emerald text-cream"
                : "border-cream/30 bg-cream/10 text-cream"
            }`}
          >
            <Coffee className="size-4" aria-hidden="true" />
          </span>
          Kells Coffee
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors duration-300 hover:text-wood ${
                solid ? "text-ink/80" : "text-cream/90"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#menu"
            className="rounded-full bg-wood-deep px-4 py-2 text-sm font-medium text-cream transition duration-300 motion-safe:hover:-translate-y-0.5 hover:bg-emerald"
          >
            View Menu
          </a>
        </nav>

        <button
          type="button"
          className={`grid size-11 place-items-center rounded-full border transition md:hidden ${
            solid
              ? "border-ink/10 text-ink"
              : "border-cream/30 text-cream"
          }`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-ink/10 bg-cream md:hidden"
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-3 text-base text-ink transition hover:bg-cream-deep"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#menu"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald px-4 py-3 text-sm font-medium text-cream"
            onClick={() => setOpen(false)}
          >
            View Menu
          </a>
        </nav>
      </div>
    </header>
  );
}
