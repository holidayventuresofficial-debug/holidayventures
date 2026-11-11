// Placeholder logo. To replace: swap the inner markup for <img src={logo} alt="Holiday Ventures" className="h-9" />.
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <circle cx="20" cy="20" r="18" className={light ? "fill-cream/10 stroke-cream" : "fill-primary/5 stroke-primary"} strokeWidth="1.5" />
        <path d="M6 22c5-4 10-4 14 0s9 4 14 0" className="stroke-accent" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M20 6c-5 5-5 23 0 28M20 6c5 5 5 23 0 28M4 17h32" className={light ? "stroke-cream/60" : "stroke-primary/50"} strokeWidth="1" fill="none" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-lg font-semibold ${light ? "text-cream" : "text-primary"}`}>Holiday Ventures</span>
        <span className={`block text-[10px] tracking-[0.25em] uppercase ${light ? "text-cream/70" : "text-muted-foreground"}`}>Tailor-made travel</span>
      </span>
    </span>
  );
}
