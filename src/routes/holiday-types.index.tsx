import { createFileRoute, Link } from "@tanstack/react-router";
import { holidayTypes, typeImages } from "@/data/holidayTypes";
import { PageHero, CtaBand } from "@/components/site/Page";
import { SmartImg } from "@/components/site/Cards";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { breadcrumbLd, faqLd, ldScript, pageMeta } from "@/lib/seo";

const crumbs = [{ name: "Home", path: "/" }, { name: "Holiday types", path: "/holiday-types" }];
const faqs: FaqItem[] = [
  { q: "What's the difference between twin-centre and multi-centre?", a: "A twin-centre trip has two stops, often a city and a beach. Multi-centre has three or more. Both include the connections between stops." },
  { q: "Is all-inclusive better value?", a: "It often is if you plan to eat and drink at the resort. If you'd rather explore local restaurants, bed and breakfast can work out cheaper." },
  { q: "Do you offer holidays during school breaks?", a: "Yes. We plan half-term, Easter, summer and Christmas holidays, and recommend booking early for these dates." },
];
const groups = { Style: "Holiday styles", Occasion: "Seasons & occasions", Deals: "Deals & offers" } as const;

export const Route = createFileRoute("/holiday-types/")({
  head: () => ({ ...pageMeta({ title: "Holiday Types: Honeymoon, Family & More | Holiday Ventures", description: "Find the right style of trip: all-inclusive, honeymoon, family, safari, multi-centre, winter sun and seasonal holidays from the UK.", path: "/holiday-types" }), scripts: [ldScript(breadcrumbLd(crumbs)), ldScript(faqLd(faqs))] }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Holiday types" title="Holiday types for every kind of traveller" intro="Start with how you want to travel. Each holiday type below explains who it suits, when to go and which destinations fit, so you can narrow down ideas before speaking to us." image={typeImages("honeymoon")[0]?.url} />
      <div className="container-x py-16">
        {(Object.keys(groups) as (keyof typeof groups)[]).map((g) => (
          <section key={g} className="mb-16" aria-labelledby={`g-${g}`}>
            <h2 id={`g-${g}`} className="text-3xl text-primary">{groups[g]}</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {holidayTypes.filter((t) => t.group === g).map((t) => (
                <Link key={t.slug} to="/holiday-types/$slug" params={{ slug: t.slug }} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl">
                  <SmartImg src={typeImages(t.slug)[0]?.url} alt={`${t.name} holidays`} className="absolute inset-0 h-full w-full transition-transform duration-[2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-fade" />
                  <div className="absolute bottom-0 p-5 text-cream"><h3 className="text-xl">{t.name}</h3><p className="mt-1 text-xs text-cream/75 line-clamp-2">{t.summary}</p></div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
