import { lazy, Suspense, useEffect, useState } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Destination } from "@/data/destinations";
import { gbp } from "@/data/packages";
import { SearchBar } from "@/components/site/SearchBar";
import skyImage from "@/assets/daytime-sky.jpg";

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
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-sky text-primary" aria-labelledby="hero-h">
      <img src={skyImage} alt="" width={1920} height={1088} loading="eager" fetchPriority="high" className="absolute inset-0 -z-30 h-full w-full object-cover" />
      {!reduced && <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <span className="sky-cloud sky-cloud-one" /><span className="sky-cloud sky-cloud-two" />
        {[12, 24, 38, 51, 66, 79, 88].map((left, i) => <span key={left} className="sky-star" style={{ left: `${left}%`, top: `${12 + (i % 3) * 14}%`, animationDelay: `${i * 0.7}s` }} />)}
        <span className="shooting-star shooting-star-one" /><span className="shooting-star shooting-star-two" />
      </div>}
      <div data-globe className="absolute inset-0 -z-10 lg:left-[28%]">
        <ClientOnly fallback={null}>
          {mode === "3d" ? (
            <Suspense fallback={null}><GlobeScene onSelect={setSelected} active={selected?.slug ?? null} reducedMotion={reduced} /></Suspense>
          ) : mode === "static" ? (
            <div className="flex h-full items-center justify-center"><img src="/textures/earth.jpg" alt="" className="aspect-square w-[70%] rounded-full object-cover shadow-lift" /></div>
          ) : null}
        </ClientOnly>
      </div>
      <div className="container-x pointer-events-none flex min-h-[100svh] flex-col justify-center pb-48 pt-36">
        <div className="sky-copy max-w-xl animate-fade-up">
          <p className="eyebrow">UK holiday specialists · ATOL & IATA licensed</p>
          <h1 id="hero-h" className="mt-5 text-5xl leading-[1.05] md:text-7xl">Your World.<br /><em className="text-primary">Beautifully</em> Planned.</h1>
          <p className="mt-6 max-w-md text-lg text-primary/85">Tailor-made holidays from the UK to 36 destinations, with flights, hotels and transfers arranged by one team. Spin the globe to start exploring.</p>
          <div className="pointer-events-auto mt-9 flex flex-wrap gap-3">
            <Button asChild variant="cta" size="xl"><Link to="/special-offers">Explore Holidays</Link></Button>
            <Button asChild variant="forest" size="xl"><Link to="/enquire">Enquire Now</Link></Button>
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
      <div className="absolute inset-x-0 bottom-16 z-10"><div className="container-x"><SearchBar /></div></div>
    </section>
  );
}
