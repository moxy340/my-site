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
          ? "bg-espresso/95 shadow-[0_1px_0_rgba(246,239,230,0.1)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-lg tracking-tight text-parchment transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
          onClick={() => setOpen(false)}
        >
          <span
            className={`grid size-9 place-items-center rounded-full border transition-colors ${
              solid
                ? "border-caramel bg-caramel text-espresso"
                : "border-caramel/60 bg-caramel/15 text-caramel"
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
              className="text-sm tracking-wide text-parchment/80 transition-colors duration-300 hover:text-caramel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#menu"
            className="rounded-full bg-caramel px-4 py-2 text-sm font-medium text-espresso transition duration-300 hover:bg-caramel-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parchment motion-safe:hover:-translate-y-0.5"
          >
            View Menu
          </a>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-parchment/30 text-parchment transition hover:border-caramel hover:text-caramel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel md:hidden"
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
        className="border-t border-parchment/10 bg-espresso md:hidden"
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-3 text-base text-parchment transition hover:bg-parchment/10"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#menu"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-caramel px-4 py-3 text-sm font-medium text-espresso"
            onClick={() => setOpen(false)}
          >
            View Menu
          </a>
        </nav>
      </div>
    </header>
  );
}
