import { createFileRoute } from "@tanstack/react-router";
import { destinations, destImages, type Region } from "@/data/destinations";
import { DestinationCard } from "@/components/site/Cards";
import { PageHero, KeyFacts, CtaBand } from "@/components/site/Page";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { Reveal } from "@/components/site/Reveal";
import { breadcrumbLd, faqLd, ldScript, pageMeta } from "@/lib/seo";

const faqs: FaqItem[] = [
  { q: "Which destinations do you cover?", a: `We plan holidays to ${destinations.length} destinations across the Indian Ocean, Asia, the Americas, the Caribbean, the Middle East, Africa, Europe and Oceania.` },
  { q: "Can I combine two destinations?", a: "Yes. Twin and multi-centre trips, such as Dubai with the Maldives or Bangkok with the Thai islands, are among our most requested itineraries." },
  { q: "Where is warm in the UK winter?", a: "The Maldives, Thailand, the UAE, the Caribbean, Cape Verde and Mexico are all reliable choices between November and March." },
];
const crumbs = [{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }];
const regions: Region[] = ["Indian Ocean", "Asia", "Middle East", "Caribbean", "Americas", "Africa", "Europe", "Oceania"];

export const Route = createFileRoute("/destinations/")({
  head: () => ({ ...pageMeta({ title: "Holiday Destinations from the UK | Holiday Ventures", description: `Explore ${destinations.length} holiday destinations, with best months, flight times and starting prices for UK travellers.`, path: "/destinations", image: destImages("maldives")[0]?.url }), scripts: [ldScript(breadcrumbLd(crumbs)), ldScript(faqLd(faqs))] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Destinations" title="Holiday destinations from the UK" image={destImages("maldives")[0]?.url} intro={`We arrange tailor-made holidays to ${destinations.length} destinations worldwide. Use the table to compare the best months and flight times, then open a destination for areas, ideas and packages.`} />
      <div className="container-x py-16">
        <KeyFacts facts={[["Destinations", String(destinations.length)], ["Winter sun picks", "Maldives, Thailand, UAE, Caribbean"], ["Short-haul", "Europe, Morocco, Malta, Iceland"], ["Licences", "ATOL & IATA"]]} />
        {regions.map((r) => { const list = destinations.filter((d) => d.region === r); return list.length ? (
          <section key={r} className="mt-16" aria-labelledby={`r-${r}`}>
            <h2 id={`r-${r}`} className="text-3xl text-primary">{r}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((d, i) => <Reveal key={d.slug} delay={i * 0.04}><DestinationCard d={d} /></Reveal>)}</div>
          </section>) : null; })}
        <section className="mt-20" aria-labelledby="cmp-h">
          <h2 id="cmp-h" className="text-3xl text-primary">Best months at a glance</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl bg-card shadow-soft">
            <table className="w-full text-left text-sm">
              <thead className="bg-primary text-cream"><tr><th className="p-4">Destination</th><th className="p-4">Best months</th><th className="p-4">Flight time</th></tr></thead>
              <tbody>{destinations.map((d) => <tr key={d.slug} className="border-t"><td className="p-4 font-medium text-primary"><a href={`/destinations/${d.slug}`} className="hover:text-accent">{d.name}</a></td><td className="p-4">{d.bestMonths}</td><td className="p-4 text-muted-foreground">{d.flightTime}</td></tr>)}</tbody>
            </table>
          </div>
        </section>
      </div>
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
