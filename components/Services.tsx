"use client";

import type { Copy } from "@/lib/copy";
import Reveal from "./Reveal";

/** Moves the card's spotlight with the cursor. */
const spotlight = {
  onMouseMove: (event: React.MouseEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  },
};

export default function Services({ t }: { t: Copy }) {
  return (
    <section id="services" className="scroll-mt-24 border-t border-hair/70 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="label">{t.services.label}</p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.02em] whitespace-pre-line text-cream">
            {t.services.title}
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-6 max-w-xl leading-relaxed text-ash">
            {t.services.lead}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {t.services.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 110}>
              <div
                {...spotlight}
                className="group panel relative flex h-full flex-col overflow-hidden rounded-2xl p-7 transition-colors duration-500 hover:border-gold/30 sm:p-9"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(340px circle at var(--mx,50%) var(--my,50%), rgb(217 178 106 / .12), transparent 65%)",
                  }}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold text-cream">
                    {item.name}
                  </h3>
                  <span className="hairline shrink-0 rounded-full px-3 py-1 font-mono text-[0.62rem] tracking-wide text-gold">
                    {item.meta}
                  </span>
                </div>

                <p className="relative mt-4 mb-7 text-sm leading-relaxed text-ash">
                  {item.copy}
                </p>

                <div className="relative mt-auto flex items-baseline gap-3 border-t border-hair/70 pt-5">
                  <span className="font-display text-[clamp(1.6rem,3.4vw,2.1rem)] font-semibold tracking-tight text-gilded">
                    {item.price}
                  </span>
                  <span className="font-mono text-[0.62rem] tracking-[0.18em] text-slate uppercase">
                    {t.services.priceUnit}
                  </span>
                </div>

                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-linear-to-r from-gold to-transparent transition-transform duration-700 group-hover:scale-x-100"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 font-mono text-[0.68rem] leading-relaxed tracking-[0.14em] text-slate uppercase">
            {t.services.priceNote}
          </p>
        </Reveal>

        {/* Payment methods — part of the same money conversation */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Reveal>
              <p className="label">{t.payments.label}</p>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="mt-5 font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-cream">
                {t.payments.title}
              </h3>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash">
                {t.payments.lead}
              </p>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {t.payments.methods.map((method, index) => (
              <Reveal key={method.name} delay={index * 110}>
                <div
                  {...spotlight}
                  className="group panel relative h-full overflow-hidden rounded-2xl p-7 transition-colors duration-500 hover:border-gold/30"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(300px circle at var(--mx,50%) var(--my,50%), rgb(217 178 106 / .12), transparent 65%)",
                    }}
                  />

                  <span className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/35 text-gold">
                    {index === 0 ? (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        <circle cx="12" cy="12" r="9" />
                        <path d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 0 0 18a15 15 0 0 0 0-18Z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                        <path d="M2.5 9.5h19M6 15h4" />
                      </svg>
                    )}
                  </span>

                  <h4 className="relative mt-5 font-display text-xl font-semibold text-cream">
                    {method.name}
                  </h4>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-ash">
                    {method.copy}
                  </p>

                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-linear-to-r from-gold to-transparent transition-transform duration-700 group-hover:scale-x-100"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
