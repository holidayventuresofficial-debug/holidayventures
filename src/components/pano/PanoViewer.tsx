import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Maximize2, Move3d } from "lucide-react";

const PanoScene = lazy(() => import("./PanoScene"));
export type PanoPointer = { x: number; y: number; active: boolean };

/** Hover/touch-controlled 360° viewer. `src` must be a 2:1 equirectangular image. */
export function PanoViewer({ src = "/pano/beach.jpg", caption }: { src?: string; caption?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const pointer = useRef<PanoPointer>({ x: 0, y: 0, active: false });
  const [on, setOn] = useState(false);
  const [hint, setHint] = useState(true);
  useEffect(() => { const t = window.setTimeout(() => setHint(false), 5000); return () => window.clearTimeout(t); }, []);
  const move = (clientX: number, clientY: number) => {
    const r = box.current?.getBoundingClientRect(); if (!r) return;
    pointer.current = { x: ((clientX - r.left) / r.width - 0.5) * 2, y: ((clientY - r.top) / r.height - 0.5) * 2, active: true };
    setOn(true);
  };
  return (
    <figure>
      <div
        ref={box}
        className="relative aspect-[16/9] touch-pan-y overflow-hidden rounded-3xl bg-forest-deep shadow-lift"
        onPointerEnter={(e) => move(e.clientX, e.clientY)}
        onPointerMove={(e) => move(e.clientX, e.clientY)}
        onPointerLeave={() => { pointer.current.active = false; }}
        onTouchStart={(e) => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY); }}
        onTouchMove={(e) => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY); }}
      >
        {on ? (
          <ClientOnly fallback={null}><Suspense fallback={<p className="grid h-full place-items-center text-cream/70">Loading 360° view…</p>}><PanoScene src={src} pointer={pointer} /></Suspense></ClientOnly>
        ) : <img src={src} alt="360° beach panorama" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
        <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"><Move3d className="h-3.5 w-3.5" />360°</span>
        {hint && <p className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-cream px-4 py-2 text-xs text-primary shadow-soft transition-opacity duration-700">Move your mouse or swipe to look around</p>}
        <button onClick={() => box.current?.requestFullscreen?.()} className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full glass-dark px-4 py-2 text-xs text-cream" aria-label="Open panorama fullscreen"><Maximize2 className="h-3.5 w-3.5" /> Fullscreen</button>
      </div>
      <figcaption className="mt-3 text-xs text-muted-foreground">{caption ?? "Move your mouse or swipe to look around. Sample 360° beach panorama (Wikimedia Commons); resort-specific tours will be added."}</figcaption>
    </figure>
  );
}
