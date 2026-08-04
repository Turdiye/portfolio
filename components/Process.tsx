import type { Copy } from "@/lib/copy";
import Reveal from "./Reveal";

export default function Process({ t }: { t: Copy }) {
  return (
    <section id="process" className="scroll-mt-24 border-t border-hair/70 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Reveal>
              <p className="label">{t.process.label}</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.03] font-semibold tracking-[-0.02em] whitespace-pre-line text-cream">
                {t.process.title}
              </h2>
            </Reveal>
          </div>

          <div className="relative">
            {/* Vertical rail the steps hang from */}
            <Reveal
              variant="draw"
              className="absolute top-2 bottom-2 left-[13px] w-px origin-top bg-linear-to-b from-gold/60 via-hair to-transparent"
            >
              <span />
            </Reveal>

            <ol>
              {t.process.steps.map((step, index) => (
                <Reveal key={step.name} delay={index * 120} as="li">
                  <div className="relative flex gap-6 pb-10 last:pb-0">
                    <span className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/40 bg-void font-mono text-[0.62rem] text-gold">
                      {index + 1}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="font-display text-xl font-semibold text-cream">
                        {step.name}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-ash">
                        {step.copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
