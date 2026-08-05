"use client";

import { useState } from "react";
import type { Copy } from "@/lib/copy";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/projects";
import Reveal from "./Reveal";

export default function Contact({ t, locale }: { t: Copy; locale: Locale }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.contacts.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (insecure context) — the mailto link still works.
    }
  };

  const channels = [
    { name: "Telegram", ...site.contacts.telegram },
    { name: "GitHub", ...site.contacts.github },
  ];

  return (
    <section id="contact" className="scroll-mt-24 border-t border-hair/70 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <p className="label">{t.contact.label}</p>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.02em] whitespace-pre-line">
                <span className="text-cream">{t.contact.title}</span>
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 max-w-md leading-relaxed text-ash">
                {t.contact.lead}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.contacts.email}`}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-gold-lit via-gold to-gold-deep px-7 py-4 text-sm font-medium text-void transition-shadow duration-300 hover:shadow-[0_22px_60px_-20px_rgb(217_178_106/.9)]"
                >
                  <span className="relative z-10 font-mono text-[0.8rem] tracking-wide">
                    {site.contacts.email}
                  </span>
                  <span className="absolute inset-0 translate-x-[-130%] bg-linear-to-r from-transparent via-white/70 to-transparent transition-transform duration-800 group-hover:translate-x-[130%]" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="hairline rounded-full px-5 py-4 font-mono text-[0.68rem] tracking-[0.16em] text-ash uppercase transition-all duration-300 hover:border-gold/50 hover:text-gold"
                >
                  {copied ? t.contact.copied : t.contact.copyEmail}
                </button>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <p className="mt-6 flex items-center gap-2.5 font-mono text-[0.68rem] tracking-[0.18em] text-slate uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-gold" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                {t.contact.availability}
              </p>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <ul className="panel divide-y divide-hair/70 overflow-hidden rounded-2xl">
              {channels.map((channel) => (
                <li key={channel.name}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors duration-300 hover:bg-cream/[0.03]"
                  >
                    <span>
                      <span className="label block">{channel.name}</span>
                      <span className="mt-1.5 block font-mono text-sm text-cream transition-colors duration-300 group-hover:text-gold">
                        {channel.label}
                      </span>
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-hair text-ash transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-void">
                      ↗
                    </span>
                  </a>
                </li>
              ))}

              <li className="px-6 py-5">
                <span className="label block">
                  {locale === "ru" ? "Где я" : "Based in"}
                </span>
                <span className="mt-1.5 block font-mono text-sm text-cream">
                  {site.location[locale]}
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
