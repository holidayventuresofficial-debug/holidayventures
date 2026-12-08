import { lazy, Suspense, useEffect, useState } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Destination } from "@/data/destinations";
import { gbp } from "@/data/packages";
import { SearchBar } from "@/components/site/SearchBar";

const GlobeScene = lazy(() => import("./GlobeScene"));

function canUseWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

export function GlobeHero() {
  const [selected, setSelected] = useState<Destination | null>(null);
  const [mode, setMode] = useState<"3d" | "static" | null>(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 2;
    setReduced(rm);
    setMode(canUseWebGL() && !lowEnd ? "3d" : "static");
  }, []);

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-hero text-cream" aria-labelledby="hero-h">
      <div data-globe className="absolute -right-[36%] top-[10%] -z-10 h-[44%] w-full opacity-60 sm:-right-[20%] sm:top-[6%] sm:h-[58%] sm:w-[92%] md:-right-[18%] md:top-[6%] md:h-[68%] md:w-[90%] md:opacity-90 lg:inset-y-0 lg:left-[28%] lg:right-0 lg:top-0 lg:h-auto lg:w-auto lg:opacity-100">
        <img src="/textures/earth.jpg" alt="" aria-hidden="true" className="absolute inset-0 m-auto aspect-square w-[74%] rounded-full object-cover shadow-lift" />
        <ClientOnly fallback={null}>
          {mode === "3d" ? (
            <Suspense fallback={null}><GlobeScene onSelect={setSelected} active={selected?.slug ?? null} reducedMotion={reduced} /></Suspense>
          ) : null}
        </ClientOnly>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/95 via-forest-deep/45 to-transparent md:from-forest-deep/90 md:via-forest-deep/20" />
      <div className="container-x pointer-events-none flex min-h-[100svh] flex-col justify-center pt-28 md:pt-36 lg:pb-48">
        <div className="max-w-xl animate-fade-up">
          <p className="eyebrow text-glow">UK holiday specialists · ATOL & IATA licensed</p>
          <h1 id="hero-h" className="mt-5 text-5xl leading-[1.05] md:text-7xl">Your World.<br /><em className="text-glow">Beautifully</em> Planned.</h1>
          <p className="mt-6 max-w-md text-lg text-cream/85">Tailor-made holidays from the UK to 36 destinations, with flights, hotels and transfers arranged by one team. Spin the globe to start exploring.</p>
          <div className="pointer-events-auto mt-9 flex flex-wrap gap-3">
            <Button asChild variant="cta" size="xl"><Link to="/special-offers">Explore Holidays</Link></Button>
            <Button asChild variant="ghostLight" size="xl"><Link to="/enquire">Enquire Now</Link></Button>
          </div>
        </div>
      </div>
      {selected && (
        <div className="absolute right-5 top-32 z-20 w-72 rounded-2xl glass p-5 text-foreground shadow-lift animate-fade-up md:bottom-48 md:right-10 md:top-auto" style={{ animationDuration: ".5s" }} role="dialog" aria-label={`${selected.name} holidays`}>
          <button onClick={() => setSelected(null)} className="absolute right-3 top-3 text-muted-foreground" aria-label="Close"><X className="h-4 w-4" /></button>
          <p className="eyebrow">{selected.region}</p><p className="mt-1 font-display text-2xl text-primary">{selected.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{selected.priceFrom ? <>from <strong className="text-primary">{gbp(selected.priceFrom)} pp</strong></> : "Prices tailored on enquiry"}</p>
          <p className="mt-2 text-xs text-muted-foreground">Best: {selected.bestMonths}</p>
          <Button asChild variant="forest" className="mt-4 w-full"><Link to="/destinations/$slug" params={{ slug: selected.slug }}>View holidays</Link></Button>
        </div>
      )}
      <div className="relative z-10 mt-10 pb-8 lg:absolute lg:inset-x-0 lg:bottom-16 lg:mt-0 lg:pb-0"><div className="container-x"><SearchBar /></div></div>
    </section>
  );
}
