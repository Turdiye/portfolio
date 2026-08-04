import type { Copy } from "@/lib/copy";

export default function Ticker({ t }: { t: Copy }) {
  const items = [...t.ticker, ...t.ticker];

  return (
    <div className="relative border-y border-hair/70 py-5">
      <div
        className="overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="animate-ticker flex w-max items-center gap-10 pr-10 hover:[animation-play-state:paused]">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-10 font-display text-xl whitespace-nowrap text-cream/35 transition-colors duration-500 hover:text-gold sm:text-2xl"
            >
              {item}
              <span className="text-xs text-gold/50">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
