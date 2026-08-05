import type { Copy } from "@/lib/copy";
import { site } from "@/lib/site";

export default function Footer({ t }: { t: Copy }) {
  return (
    <footer className="border-t border-hair/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg text-cream">
          {site.brandParts.first}{" "}
          <span className="text-gold">{site.brandParts.last}</span>
        </p>

        <a
          href={site.contacts.github.href}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-2.5 self-start font-mono text-[0.72rem] tracking-[0.14em] text-ash transition-colors duration-300 hover:text-gold sm:self-auto"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.93-.89-1.18-.89-1.18-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.19c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
          </svg>
          GitHub · {site.contacts.github.label}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
            ↗
          </span>
        </a>

        <p className="font-mono text-[0.68rem] tracking-wide text-slate">
          {t.footer.built}
        </p>
        <p className="font-mono text-[0.68rem] tracking-wide text-slate">
          © {new Date().getFullYear()} {site.brand}. {t.footer.rights}.
        </p>
      </div>
    </footer>
  );
}
