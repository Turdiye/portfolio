import type { Copy } from "@/lib/copy";
import { site } from "@/lib/site";

export default function Footer({ t }: { t: Copy }) {
  return (
    <footer className="border-t border-hair/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg text-cream">
          R<span className="text-gold">.</span>Community
        </p>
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
