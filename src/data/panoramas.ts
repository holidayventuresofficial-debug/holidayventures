import overwater from "@/assets/pano-overwater.jpg";
import oldTown from "@/assets/pano-old-town.jpg";
import canyon from "@/assets/pano-canyon.jpg";
import thaiBeach from "@/assets/pano-thai-beach.jpg";

export interface Panorama { id: string; label: string; src: string; caption: string }

export const panoramas: Panorama[] = [
  { id: "maldives", label: "Maldives villa", src: overwater, caption: "Illustrative 360° view from a Maldives overwater villa deck." },
  { id: "thailand", label: "Thai beach", src: thaiBeach, caption: "Illustrative 360° view of a Thai island beach with limestone karsts." },
  { id: "europe", label: "European old town", src: oldTown, caption: "Illustrative 360° view of a Central European old-town square." },
  { id: "usa", label: "American West", src: canyon, caption: "Illustrative 360° view of a desert road in the American West." },
  { id: "beach", label: "Tropical beach", src: "/pano/beach.jpg", caption: "Sample 360° beach panorama (Wikimedia Commons)." },
];

/** Each package gets the panorama for its destination; unknown destinations fall back to the beach view. */
export function panoramaForDestination(destination: string): Panorama {
  return panoramas.find((p) => p.id === destination) ?? panoramas[panoramas.length - 1]!;
}
