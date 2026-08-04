"use client";

import type { Copy } from "@/lib/copy";
import { projects, type Locale, type Project } from "@/lib/projects";
import Reveal from "./Reveal";

function BrowserFrame({
  project,
  alt,
}: {
  project: Project;
  alt: string;
}) {
  return (
    <div className="group/frame relative">
      {/* Accent bloom picked from the project's own palette */}
      <span
        aria-hidden
        className="absolute -inset-6 rounded-3xl opacity-30 blur-[60px] transition-opacity duration-700 group-hover/frame:opacity-60"
        style={{
          background: `linear-gradient(120deg, ${project.accent[0]}, ${project.accent[1]})`,
        }}
      />

      <div className="panel relative overflow-hidden rounded-xl">
        <div className="flex items-center gap-2 border-b border-hair/80 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-cream/20" />
          <span className="h-2 w-2 rounded-full bg-cream/20" />
          <span className="h-2 w-2 rounded-full bg-cream/20" />
          <span className="ml-3 truncate rounded-full bg-void/60 px-3 py-1 font-mono text-[0.62rem] tracking-wide text-slate">
            {project.name}
          </span>
        </div>

        <div className="relative overflow-hidden bg-void">
          <img
            src={project.image}
            alt={alt}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="w-full origin-top transition-transform duration-[1.2s] ease-out group-hover/frame:scale-[1.04]"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-void/45 via-transparent to-transparent"
          />
        </div>
      </div>
    </div>
  );
}

function ProjectRow({
  project,
  index,
  t,
  locale,
}: {
  project: Project;
  index: number;
  t: Copy;
  locale: Locale;
}) {
  const info = project[locale];
  const flipped = index % 2 === 1;

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal
        delay={80}
        className={flipped ? "lg:order-2" : undefined}
      >
        <BrowserFrame project={project} alt={`${project.name} — ${info.kind}`} />
      </Reveal>

      <div className={flipped ? "lg:order-1" : undefined}>
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-gold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px flex-1 bg-hair" />
            <span className="label">{info.kind}</span>
            <span className="font-mono text-xs text-slate">{project.year}</span>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            {project.name}
          </h3>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-5">
            <p className="label">{t.work.purposeLabel}</p>
            <p className="mt-2 leading-relaxed text-ash">{info.purpose}</p>
          </div>
        </Reveal>

        <Reveal delay={210}>
          <div className="mt-6">
            <p className="label">{t.work.doesLabel}</p>
            <ul className="mt-3 space-y-2.5">
              {info.does.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ash">
                  <span
                    aria-hidden
                    className="mt-[0.55rem] h-1 w-1 shrink-0 rotate-45 bg-gold"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={270}>
          <div className="mt-6">
            <p className="label">{t.work.stackLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="hairline rounded-full px-3 py-1.5 font-mono text-[0.68rem] text-ash transition-colors duration-300 hover:border-gold/45 hover:text-gold"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={330}>
          <div className="mt-7">
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-cream"
              >
                <span className="relative">
                  {t.work.liveCta}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-gold transition-transform duration-500 group-hover:origin-left" />
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-hair transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-void">
                  ↗
                </span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.18em] text-slate uppercase">
                <span className="h-1 w-1 rounded-full bg-slate" />
                {t.work.noLive}
              </span>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export default function Work({ t, locale }: { t: Copy; locale: Locale }) {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <p className="label">{t.work.label}</p>
      </Reveal>

      <Reveal delay={80}>
        <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.2rem,5.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.02em] whitespace-pre-line text-cream">
          {t.work.title}
        </h2>
      </Reveal>

      <Reveal delay={150}>
        <p className="mt-6 max-w-xl leading-relaxed text-ash">{t.work.lead}</p>
      </Reveal>

      <Reveal variant="draw" className="mt-12 h-px bg-linear-to-r from-gold/60 to-transparent" delay={200}>
        <span />
      </Reveal>

      <div className="mt-16 space-y-28">
        {projects.map((project, index) => (
          <ProjectRow
            key={project.slug}
            project={project}
            index={index}
            t={t}
            locale={locale}
          />
        ))}
      </div>
    </section>
  );
}
