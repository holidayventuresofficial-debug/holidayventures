import { lazy, Suspense, useRef, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Maximize2, Move3d } from "lucide-react";

const PanoScene = lazy(() => import("./PanoScene"));

/** Interactive 360° viewer. `src` must be a 2:1 equirectangular image. */
export function PanoViewer({ src = "/pano/beach.jpg", caption }: { src?: string; caption?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  return (
    <figure>
      <div ref={box} className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-forest-deep shadow-lift">
        {on ? (
          <ClientOnly fallback={null}><Suspense fallback={<p className="grid h-full place-items-center text-cream/70">Loading 360° view…</p>}><PanoScene src={src} /></Suspense></ClientOnly>
        ) : (
          <button onClick={() => setOn(true)} className="group absolute inset-0 grid place-items-center">
            <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70" />
            <span className="relative flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground shadow-lift transition group-hover:scale-105"><Move3d className="h-5 w-5" /> View in 360°</span>
          </button>
        )}
        {on && (
          <button onClick={() => box.current?.requestFullscreen?.()} className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full glass-dark px-4 py-2 text-xs text-cream" aria-label="Fullscreen">
            <Maximize2 className="h-3.5 w-3.5" /> Fullscreen
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-xs text-muted-foreground">{caption ?? "Drag to look around. Sample 360° beach panorama (Wikimedia Commons); resort-specific tours will be added."}</figcaption>
    </figure>
  );
}
