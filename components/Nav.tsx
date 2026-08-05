"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Copy } from "@/lib/copy";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/projects";

export default function Nav({ t, locale }: { t: Copy; locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 20);
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#work", label: t.nav.work },
    { href: "#services", label: t.nav.services },
    { href: "#process", label: t.nav.process },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-700 ${
          scrolled
            ? "border-b border-hair/70 bg-void/75 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link
            href={locale === "ru" ? "/" : "/en"}
            className="group flex items-baseline gap-2.5"
          >
            <span className="font-display text-xl font-semibold tracking-tight text-cream">
              {site.brandParts.first}{" "}
              <span className="text-gold">{site.brandParts.last}</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-5 md:flex lg:gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative font-mono text-[0.7rem] tracking-[0.18em] text-ash uppercase transition-colors duration-300 hover:text-cream"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <Link
              href={locale === "ru" ? "/en" : "/"}
              aria-label={t.nav.switchLabel}
              className="hairline rounded-full px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.14em] text-ash transition-all duration-300 hover:border-gold/50 hover:text-gold"
            >
              {t.nav.switchTo}
            </Link>

            <a
              href="#contact"
              className="hidden rounded-full bg-cream px-5 py-2 text-sm font-medium text-void transition-all duration-300 hover:bg-gold sm:block"
            >
              {t.nav.contact}
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={t.nav.work}
              className="hairline grid h-9 w-9 place-items-center rounded-full md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute inset-x-0 top-0 h-px bg-cream transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute inset-x-0 top-[6px] h-px bg-cream transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
                />
                <span
                  className={`absolute inset-x-0 top-[12px] h-px bg-cream transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </nav>

        <div
          className={`grid overflow-hidden transition-all duration-500 md:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <ul className="min-h-0 px-6 pb-5">
            {[...links, { href: "#contact", label: t.nav.contact }].map(
              (link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-hair/60 py-3.5 font-display text-2xl text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ),
            )}
            <li className="pt-4 font-mono text-[0.7rem] tracking-[0.18em] text-slate uppercase">
              {site.location[locale]}
            </li>
          </ul>
        </div>
      </div>

      <div
        className="h-px origin-left bg-linear-to-r from-gold-deep via-gold to-gold-lit"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </header>
  );
}
