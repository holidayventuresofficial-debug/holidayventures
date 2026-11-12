import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Plane, Moon, MapPin } from "lucide-react";
import { packageImages, priceLabel, type HolidayPackage } from "@/data/packages";
import { destImages, type Destination } from "@/data/destinations";
import { gbp } from "@/data/packages";
import fallbackImage from "@/assets/travel-fallback.jpg";

export function SmartImg({ src, alt, className = "", eager = false }: { src?: string | undefined; alt: string; className?: string; eager?: boolean }) {
  const [current, setCurrent] = useState(src || fallbackImage);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => { setCurrent(src || fallbackImage); setLoaded(false); setFailed(false); }, [src]);
  if (failed) return <div role="img" aria-label={alt} className={`grid place-items-center bg-sand p-4 text-center text-xs text-muted-foreground ${className}`}>Image unavailable</div>;
  return (
    <img
      src={current}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        setLoaded(false);
        if (current !== fallbackImage) setCurrent(fallbackImage);
        else setFailed(true);
      }}
      className={`bg-sand object-cover ${loaded ? "" : "animate-pulse"} ${className}`}
    />
  );
}

function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return { ref, onMouseMove: onMove, onMouseLeave: onLeave };
}

export function PackageCard({ p }: { p: HolidayPackage }) {
  const tilt = useTilt();
  const img = packageImages(p.slug)[0];
  return (
    <div {...tilt} className="group h-full rounded-3xl bg-card shadow-soft transition-transform duration-700 ease-out will-change-transform">
      <Link to="/holiday-package/$slug" params={{ slug: p.slug }} className="flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
          <SmartImg eager src={img?.url} alt={`${p.title}: ${img?.title ?? p.location}`} className="h-full w-full transition-transform duration-[1.6s] group-hover:scale-105" />
          <span className="absolute left-4 top-4 rounded-full bg-cream px-3 py-1 text-xs font-medium text-primary shadow-soft">{p.nights} nights</span>
          <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground shadow-soft">From {gbp(p.price)}</span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{p.location}</p>
          <h3 className="mt-2 text-xl leading-snug text-primary">{p.title}</h3>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <li className="flex items-center gap-1"><Moon className="h-3.5 w-3.5" />{p.nights} nights</li>
            <li className="flex items-center gap-1"><Plane className="h-3.5 w-3.5" />{p.inclusions.slice(0, 2).join(" & ")}</li>
          </ul>
          <div className="mt-auto flex items-end justify-between gap-3 pt-6">
            <p className="text-sm text-muted-foreground"><span className="block font-display text-2xl text-accent">{gbp(p.price)}</span>{priceLabel(p).replace(/^From £[\d,]+ /, "")}</p>
            <span className="rounded-full border border-primary/20 px-3 py-2 text-xs font-semibold text-primary group-hover:border-accent group-hover:text-accent">View details →</span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export function DestinationCard({ d, tall = false }: { d: Destination; tall?: boolean }) {
  const img = destImages(d.slug)[0];
  return (
    <Link to="/destinations/$slug" params={{ slug: d.slug }} className={`group relative block overflow-hidden rounded-3xl shadow-soft ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
      <SmartImg eager src={img?.url} alt={`${d.name}: ${img?.title ?? d.summary}`} className="absolute inset-0 h-full w-full transition-transform duration-[2s] group-hover:scale-110" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-fade" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-cream [text-shadow:0_1px_8px_var(--forest-deep)]">
        <p className="text-xs uppercase tracking-widest text-cream/85">{d.region}</p>
        <h3 className="mt-1 text-3xl">{d.name}</h3>
        <p className="mt-1 text-sm text-cream/90">{d.priceFrom ? `From ${gbp(d.priceFrom)} pp` : "Tailor-made · price on enquiry"}</p>
      </div>
    </Link>
  );
}
