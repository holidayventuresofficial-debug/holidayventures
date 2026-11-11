import type { HolidayPackage } from "@/data/packages";

export type OfferFilters = { destination?: string; type?: string; nights?: "short" | "week" | "long"; maxPrice?: number; sort?: "price-asc" | "price-desc" | "nights"; q?: string };

/** Per-person comparable price: couple prices are halved; family prices are compared as listed. */
export function filterPackages(list: HolidayPackage[], f: OfferFilters) {
  const pp = (p: HolidayPackage) => (p.priceBasis === "per couple" ? p.price / 2 : p.price);
  let out = list.filter((p) =>
    (!f.destination || p.destination === f.destination) &&
    (!f.type || p.types.includes(f.type)) &&
    (!f.nights || (f.nights === "short" ? p.nights <= 7 : f.nights === "week" ? p.nights >= 8 && p.nights <= 11 : p.nights >= 12)) &&
    (!f.maxPrice || pp(p) <= f.maxPrice) &&
    (!f.q || `${p.title} ${p.location}`.toLowerCase().includes(f.q.toLowerCase())),
  );
  if (f.sort === "price-asc") out = [...out].sort((a, b) => pp(a) - pp(b));
  if (f.sort === "price-desc") out = [...out].sort((a, b) => pp(b) - pp(a));
  if (f.sort === "nights") out = [...out].sort((a, b) => b.nights - a.nights);
  return out;
}
