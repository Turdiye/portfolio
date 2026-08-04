"use client";

import { useEffect, useRef, useState } from "react";
import type { Copy } from "@/lib/copy";
import Reveal from "./Reveal";

/** Counts up to a numeric value; non-numeric labels are shown as-is. */
function Value({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = Number.parseInt(value, 10);
  const suffix = value.replace(/^\d+/, "");
  // Starts at the final number, so it is correct without JS and for anyone
  // who asked for less motion. Only then do we rewind and count up.
  const [shown, setShown] = useState(Number.isNaN(target) ? value : String(target));

  useEffect(() => {
    if (Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const node = ref.current;
    if (!node) return;

    setShown("0");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1200;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setShown(String(Math.round(target * eased)));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-display text-4xl font-semibold text-cream sm:text-5xl">
      {shown}
      {!Number.isNaN(target) && <span className="text-gold">{suffix}</span>}
    </span>
  );
}

export default function Stats({ t }: { t: Copy }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {t.stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 100}>
            <div className="border-t border-hair pt-5">
              <Value value={stat.value} />
              <p className="mt-2 max-w-[14rem] text-sm leading-snug text-slate">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
