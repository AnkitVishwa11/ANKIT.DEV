export default function BrandLogo({ size = 'md', showMark = true, className = '' }) {
  const sizes = {
    sm: {
      mark: 'h-7 w-7 text-[10px] rounded-md',
      text: 'text-sm tracking-[0.14em]',
    },
    md: {
      mark: 'h-8 w-8 text-[11px] rounded-lg',
      text: 'text-sm sm:text-base tracking-[0.16em]',
    },
    lg: {
      mark: 'h-11 w-11 text-sm rounded-xl',
      text: 'text-3xl sm:text-5xl tracking-[0.12em]',
    },
  };

  const s = sizes[size] || sizes.md;

  return (
    <span className={`group inline-flex items-center gap-2.5 select-none ${className}`}>
      {showMark && (
        <span
          aria-hidden="true"
          className={`relative flex shrink-0 items-center justify-center border border-accent/40 bg-accent/10 font-mono font-bold text-accent transition-all duration-300 group-hover:border-accent group-hover:shadow-[0_0_18px_-4px_rgba(0,255,136,0.55)] ${s.mark}`}
        >
          <span>AV</span>
          <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-accent-secondary" />
        </span>
      )}
      <span className={`font-display font-bold uppercase text-fg leading-none ${s.text}`}>
        <span>ANKIT</span>
        <span className="inline-block mx-[1px] text-accent transition-transform duration-300 group-hover:scale-125">
          .
        </span>
        <span className="font-medium text-muted group-hover:text-fg transition-colors">DEV</span>
      </span>
    </span>
  );
}
