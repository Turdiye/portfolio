"use client";

import { useRef } from "react";
import type { Copy } from "@/lib/copy";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/projects";
import Reveal from "./Reveal";

/** Button that leans slightly toward the cursor. */
function Magnetic({
  href,
  children,
  tone = "gold",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "gold" | "ghost";
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.16}px, ${
      (event.clientY - rect.top - rect.height / 2) * 0.26
    }px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={move}
      onMouseLeave={reset}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium transition-[transform,box-shadow,border-color] duration-300 ease-out ${
        tone === "gold"
          ? "bg-linear-to-r from-gold-lit via-gold to-gold-deep text-void hover:shadow-[0_20px_60px_-18px_rgb(217_178_106/.85)]"
          : "hairline text-cream hover:border-gold/50"
      }`}
    >
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {tone === "gold" && (
        <span className="absolute inset-0 translate-x-[-130%] bg-linear-to-r from-transparent via-white/70 to-transparent transition-transform duration-800 group-hover:translate-x-[130%]" />
      )}
    </a>
  );
}

export default function Hero({ t, locale }: { t: Copy; locale: Locale }) {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pt-36 pb-20 sm:pt-44">
      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="hairline inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-gold" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <span className="font-mono text-[0.68rem] tracking-[0.2em] text-ash uppercase">
                {t.hero.status}
              </span>
            </span>
          </Reveal>

          <h1 className="mt-8 font-display text-[clamp(2.9rem,7.5vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.03em]">
            {t.hero.lines.map((line, index) => (
              <Reveal key={line} variant="wipe" delay={index * 130}>
                <span className={index === 1 ? "text-gilded" : "text-cream"}>
                  {line}
                </span>
              </Reveal>
            ))}
          </h1>

          <Reveal delay={220}>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-ash sm:text-lg">
              {t.hero.lead}
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic href="#contact">
                {t.hero.ctaPrimary}
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                  <path d="M10.7 3.3a1 1 0 0 0-1.4 1.4L13.6 9H3a1 1 0 1 0 0 2h10.6l-4.3 4.3a1 1 0 1 0 1.4 1.4l6-6a1 1 0 0 0 0-1.4l-6-6Z" />
                </svg>
              </Magnetic>
              <Magnetic href="#work" tone="ghost">
                {t.hero.ctaSecondary}
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={420}>
            <p className="mt-10 font-mono text-[0.68rem] tracking-[0.2em] text-slate uppercase">
              {site.location[locale]}
            </p>
          </Reveal>
        </div>

        {/* Portrait */}
        <Reveal delay={180} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="animate-hover relative">
            {/* Offset gold frame */}
            <span
              aria-hidden
              className="absolute -top-4 -right-4 bottom-4 left-4 rounded-sm border border-gold/35"
            />
            <span
              aria-hidden
              className="absolute -inset-6 rounded-full bg-gold/12 blur-[70px]"
            />

            <div className="relative overflow-hidden rounded-sm border border-hair">
              <picture>
                <source srcSet="/photo/portrait.webp" type="image/webp" />
                <img
                  src="/photo/portrait.jpg"
                  alt={t.hero.photoAlt}
                  width={1000}
                  height={1500}
                  fetchPriority="high"
                  className="w-full object-cover contrast-[1.08] brightness-[0.94] grayscale transition-all duration-1000 hover:brightness-100 hover:contrast-100"
                />
              </picture>

              {/* Warm duotone wash, lifts on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-linear-to-tr from-gold/25 via-transparent to-copper/15 mix-blend-overlay transition-opacity duration-1000 hover:opacity-0"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-void/85 to-transparent"
              />
              {/* Vignette so the light studio backdrop melts into the page */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 78% 68% at 50% 42%, transparent 45%, rgb(8 8 10 / .72) 100%)",
                }}
              />

              <span className="absolute bottom-4 left-4 font-mono text-[0.62rem] tracking-[0.24em] text-cream/70 uppercase">
                {site.brand}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
