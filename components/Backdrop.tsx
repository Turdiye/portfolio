/** Fixed decorative layer: warm glows, a faint grid and vignette. */
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-void" />

      <div className="animate-glow absolute -top-48 left-1/4 h-[38rem] w-[38rem] rounded-full bg-gold/12 blur-[150px]" />
      <div
        className="animate-glow absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-copper/10 blur-[140px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="animate-glow absolute -bottom-40 left-0 h-[30rem] w-[30rem] rounded-full bg-gold-deep/10 blur-[150px]"
        style={{ animationDelay: "-11s" }}
      />

      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(246 243 236 / .04) 1px, transparent 1px), linear-gradient(to bottom, rgb(246 243 236 / .04) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, #000 20%, transparent 75%)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 0%, transparent 40%, rgb(8 8 10 / .85) 100%)",
        }}
      />
    </div>
  );
}
