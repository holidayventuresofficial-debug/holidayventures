import { useState } from "react";
import { PanoViewer } from "./PanoViewer";
import { panoramas } from "@/data/panoramas";

export function PanoSwitcher() {
  const [id, setId] = useState(panoramas[0]!.id);
  const pano = panoramas.find((p) => p.id === id) ?? panoramas[0]!;
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Choose a 360° view">
        {panoramas.map((p) => (
          <button key={p.id} type="button" role="tab" aria-selected={p.id === id} onClick={() => setId(p.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${p.id === id ? "bg-accent text-accent-foreground" : "bg-cream/10 text-cream hover:bg-cream/20"}`}>
            {p.label}
          </button>
        ))}
      </div>
      <PanoViewer key={pano.id} src={pano.src} caption={pano.caption} />
    </div>
  );
}
