import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { packages, packageImages } from "@/data/packages";
import { destinations } from "@/data/destinations";
import { holidayTypes } from "@/data/holidayTypes";
import { PageHero, CtaBand } from "@/components/site/Page";
import { PackageCard } from "@/components/site/Cards";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { filterPackages, type OfferFilters } from "@/lib/filterPackages";
import { breadcrumbLd, faqLd, ldScript, pageMeta } from "@/lib/seo";

const schema = z.object({
  destination: z.string().optional(),
  type: z.string().optional(),
  nights: z.enum(["short", "week", "long"]).optional(),
  maxPrice: z.number().optional(),
  sort: z.enum(["price-asc", "price-desc", "nights"]).optional(),
  q: z.string().optional(),
});
const crumbs = [{ name: "Home", path: "/" }, { name: "Special offers", path: "/special-offers" }];
const faqs: FaqItem[] = [
  { q: "How long are offer prices available?", a: "Offer prices depend on flight and hotel availability, so they can change. Your written quote confirms the price you'll pay." },
  { q: "Are 'from' prices per person?", a: "Each card states the basis: per person, per couple or per family. It's the lowest available price for the dates we checked." },
  { q: "Can I use an offer for different dates?", a: "Often, yes. Send an enquiry with your dates and we'll check the closest price." },
];

export const Route = createFileRoute("/special-offers")({
  validateSearch: (s) => schema.parse({ ...s, maxPrice: s["maxPrice"] != null ? Number(s["maxPrice"]) : undefined }),
  head: () => ({ ...pageMeta({ title: "Holiday Deals & Special Offers | Holiday Ventures", description: "Current holiday deals from the UK with flights and transfers. Filter by destination, holiday type, nights and price.", path: "/special-offers", image: packageImages("maldives-long-stay-couple")[0]?.url }), scripts: [ldScript(breadcrumbLd(crumbs)), ldScript(faqLd(faqs))] }),
  component: Page,
});

type OfferFilterPatch = {
  [K in keyof OfferFilters]?: OfferFilters[K] | undefined;
};

function Page() {
  const f = Route.useSearch() as OfferFilters;
  const nav = useNavigate({ from: "/special-offers" });
  const set = (patch: OfferFilterPatch) => nav({ search: (prev) => ({ ...prev, ...patch }), replace: true });
  const list = filterPackages(packages, f);
  const sel = "h-11 rounded-full border border-input bg-card px-4 text-sm text-primary outline-none focus:border-accent";
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Holiday deals" title="Special offers and holiday deals" intro={`Browse ${packages.length} current packages with flights and transfers from the UK. Every price is a starting point we can tailor to your dates, hotel preferences and departure airport.`} image={packageImages("maldives-long-stay-couple")[0]?.url} />
      <div className="container-x py-12">
        <div className="sticky top-20 z-30 flex flex-wrap gap-3 rounded-3xl glass p-4 shadow-soft" role="search" aria-label="Filter offers">
          <select aria-label="Destination" className={sel} value={f.destination ?? ""} onChange={(e) => set({ destination: e.target.value || undefined })}><option value="">All destinations</option>{destinations.filter((d) => packages.some((p) => p.destination === d.slug)).map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select>
          <select aria-label="Holiday type" className={sel} value={f.type ?? ""} onChange={(e) => set({ type: e.target.value || undefined })}><option value="">All types</option>{holidayTypes.filter((t) => packages.some((p) => p.types.includes(t.slug))).map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}</select>
          <select aria-label="Nights" className={sel} value={f.nights ?? ""} onChange={(e) => set({ nights: (e.target.value || undefined) as OfferFilters["nights"] })}><option value="">Any length</option><option value="short">Up to 7 nights</option><option value="week">8–11 nights</option><option value="long">12+ nights</option></select>
          <select aria-label="Maximum price" className={sel} value={f.maxPrice ?? ""} onChange={(e) => set({ maxPrice: e.target.value ? Number(e.target.value) : undefined })}><option value="">Any price</option>{[750, 1000, 1500, 2500, 5000, 7500].map((b) => <option key={b} value={b}>Up to £{b.toLocaleString("en-GB")}</option>)}</select>
          <select aria-label="Sort" className={sel} value={f.sort ?? ""} onChange={(e) => set({ sort: (e.target.value || undefined) as OfferFilters["sort"] })}><option value="">Recommended</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="nights">Longest first</option></select>
          <button onClick={() => nav({ search: {}, replace: true })} className="h-11 px-3 text-sm font-semibold text-accent">Clear</button>
        </div>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">{list.length} {list.length === 1 ? "holiday" : "holidays"} found</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
        {list.length === 0 && <p className="py-16 text-center text-muted-foreground">No packages match those filters yet. Clear the filters or send an enquiry and we'll build one for you.</p>}
      </div>
      <Faq items={faqs} title="Holiday deals FAQs" />
      <CtaBand />
    </>
  );
}
