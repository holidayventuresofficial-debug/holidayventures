import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { getDestination, subImages, destImages } from "@/data/destinations";
import { subIntro, destinationFaqs } from "@/data/content";
import { PageHero, KeyFacts, Section, CtaBand } from "@/components/site/Page";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { Button } from "@/components/ui/button";
import { breadcrumbLd, faqLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/destinations/$slug_/$sub")({
  loader: ({ params }) => {
    const d = getDestination(params.slug); const s = d?.subs.find((x) => x.slug === params.sub);
    if (!d || !s) throw notFound();
    return { d, s };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | Holiday Ventures" }, { name: "robots", content: "noindex" }] };
    const { d, s } = loaderData;
    const crumbs = [{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }, { name: d.name, path: `/destinations/${d.slug}` }, { name: s.name, path: `/destinations/${d.slug}/${s.slug}` }];
    return { ...pageMeta({ title: `${s.name} Holidays | ${d.name} | Holiday Ventures`, description: `${s.name}, ${d.name}: ${s.summary}`.slice(0, 158), path: `/destinations/${d.slug}/${s.slug}`, image: subImages(d.slug, s.slug)[0]?.url }), scripts: [ldScript(breadcrumbLd(crumbs)), ldScript(faqLd(faqsFor(d.name, s.name, d.bestMonths)))] };
  },
  component: Page,
});

const faqsFor = (dn: string, sn: string, best: string): FaqItem[] => [
  { q: `When is the best time to visit ${sn}?`, a: `For ${dn}, ${best} is generally the best period. We'll check local conditions for your exact dates.` },
  { q: `How many nights should I spend in ${sn}?`, a: "Three to five nights suits most travellers on a multi-centre trip; a week or more works for a single-centre beach or resort stay." },
  { q: `Can I combine ${sn} with another stop?`, a: `Yes. We regularly pair ${sn} with other parts of ${dn} or a nearby country, arranging the connections for you.` },
];

function Page() {
  const { d, s } = Route.useLoaderData();
  const crumbs = [{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }, { name: d.name, path: `/destinations/${d.slug}` }, { name: s.name, path: `/destinations/${d.slug}/${s.slug}` }];
  const img = subImages(d.slug, s.slug)[0] ?? destImages(d.slug)[0];
  const faqs = faqsFor(d.name, s.name, d.bestMonths).concat(destinationFaqs(d).slice(3));
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={d.name} title={`${s.name} holidays`} intro={subIntro(d, s)} image={img?.url} imageAlt={img?.title}>
        <div className="mt-8"><Button asChild variant="cta" size="xl"><Link to="/enquire" search={{ destination: d.slug }}>Plan a {s.name} trip</Link></Button></div>
      </PageHero>
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_360px]">
        <article>
          <Section title={`What ${s.name} is like`}><p>{s.summary}</p><p>We'll recommend hotels based on whether you want to be close to restaurants and nightlife or somewhere quieter. Specific hotel suggestions are included with your quote. [Hotel recommendations TBC]</p></Section>
          <Section title="Who it suits"><p>{d.suits}. Let us know who's travelling and we'll advise whether {s.name} is the right fit or if another area would work better.</p></Section>
          <Section title="What to pack"><ul><li>Lightweight clothing and a layer for air-conditioned spaces and evenings.</li><li>High-factor, reef-safe sun cream if you'll be swimming.</li><li>Modest cover-ups for visiting religious sites, where relevant.</li><li>Copies of your passport and travel insurance details.</li></ul></Section>
          <p className="text-sm">Back to <Link to="/destinations/$slug" params={{ slug: d.slug }} className="text-accent hover:underline">all {d.name} holidays</Link>.</p>
        </article>
        <aside className="lg:sticky lg:top-28 lg:self-start"><KeyFacts facts={[["Country", d.name], ["Best months", d.bestMonths], ["Flight time", d.flightTime], ["Starting price", "Tailored quote"]]} /></aside>
      </div>
      <Faq items={faqs} title={`${s.name} FAQs`} />
      <CtaBand />
    </>
  );
}
