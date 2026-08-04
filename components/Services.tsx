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
          <h2 className="mt-5 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.02em] text-cream">
            {t.services.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {t.services.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 110}>
              <div
                {...spotlight}
                className="group panel relative h-full overflow-hidden rounded-2xl p-7 transition-colors duration-500 hover:border-gold/30 sm:p-9"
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

                <p className="relative mt-4 text-sm leading-relaxed text-ash">
                  {item.copy}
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
    </section>
  );
}
