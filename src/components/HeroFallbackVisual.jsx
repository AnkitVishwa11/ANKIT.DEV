export default function HeroFallbackVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full border border-accent/30 animate-pulse-slow" />
        <div className="absolute inset-6 rounded-full border border-dashed border-accent-secondary/45 animate-[spin_22s_linear_infinite]" />
        <div className="absolute inset-12 rounded-full border border-accent-blue/40 animate-[spin_16s_linear_infinite_reverse]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-24 w-24 rotate-45 rounded-2xl border border-accent/60 bg-accent/10 backdrop-blur-md glow-accent" />
        </div>
      </div>
    </div>
  );
}
