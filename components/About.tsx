import type { Copy } from "@/lib/copy";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function About({ t }: { t: Copy }) {
  return (
    <section id="about" className="scroll-mt-24 border-t border-hair/70 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-20">
          {/* Portrait — deliberately larger than the one in the hero */}
          <Reveal className="order-2 lg:order-1 lg:sticky lg:top-28">
            <div className="relative">
              <span
                aria-hidden
                className="absolute -top-5 -left-5 h-28 w-28 border-t border-l border-gold/40"
              />
              <span
                aria-hidden
                className="absolute -right-5 -bottom-5 h-28 w-28 border-r border-b border-gold/40"
              />
              <span
                aria-hidden
                className="absolute -inset-8 rounded-full bg-gold/10 blur-[80px]"
              />

              <div className="relative overflow-hidden rounded-sm border border-hair">
                <picture>
                  <source srcSet="/photo/portrait.webp" type="image/webp" />
                  <img
                    src="/photo/portrait.jpg"
                    alt={t.about.photoAlt}
                    width={1000}
                    height={1500}
                    loading="lazy"
                    className="w-full object-cover contrast-[1.04] brightness-[0.98] transition-transform duration-1000 hover:scale-[1.03]"
                  />
                </picture>

                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-void via-void/60 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <span className="font-display text-2xl font-semibold text-cream">
                    {site.brandParts.first}{" "}
                    <span className="text-gold">{site.brandParts.last}</span>
                  </span>
                  <a
                    href={site.contacts.github.href}
                    target="_blank"
                    rel="noopener"
                    aria-label="GitHub"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-hair bg-void/60 text-ash backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    <svg viewBox="0 0 16 16" className="h-4.5 w-4.5" fill="currentColor" aria-hidden>
                      <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.18-.89-1.18-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.19c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="label">{t.about.label}</p>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.02em] whitespace-pre-line text-cream">
                {t.about.title}
              </h2>
            </Reveal>

            {t.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={150 + index * 70}>
                <p className="mt-6 text-base leading-relaxed text-ash">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            {/* The line from the hero, given room of its own */}
            <Reveal delay={300}>
              <figure className="panel relative mt-10 overflow-hidden rounded-2xl p-8 sm:p-10">
                <span
                  aria-hidden
                  className="absolute -top-6 left-6 font-display text-[7rem] leading-none text-gold/15 select-none"
                >
                  “
                </span>
                <blockquote className="relative font-display text-[clamp(1.35rem,3vw,1.9rem)] leading-snug font-medium text-cream">
                  {t.about.quote}
                </blockquote>
                <figcaption className="relative mt-5 font-mono text-[0.68rem] tracking-[0.18em] text-slate uppercase">
                  {t.about.quoteCaption}
                </figcaption>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-gold via-gold/20 to-transparent"
                />
              </figure>
            </Reveal>

            <Reveal delay={360}>
              <p className="label mt-12">{t.about.pointsLabel}</p>
            </Reveal>

            <ul className="mt-6">
              {t.about.points.map((point, index) => (
                <Reveal key={point.name} delay={400 + index * 90} as="li">
                  <div className="group flex gap-5 border-t border-hair/70 py-5">
                    <span className="mt-1 font-mono text-[0.62rem] text-gold/70 transition-colors duration-300 group-hover:text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-cream">
                        {point.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ash">
                        {point.copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
