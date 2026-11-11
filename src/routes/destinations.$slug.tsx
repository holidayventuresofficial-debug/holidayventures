import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { getDestination, destImages, subImages, destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { holidayTypes } from "@/data/holidayTypes";
import { destinationFaqs, destinationIntro } from "@/data/content";
import { PageHero, KeyFacts, Section, CtaBand } from "@/components/site/Page";
import { PackageCard, SmartImg, DestinationCard } from "@/components/site/Cards";
import { Faq } from "@/components/site/Faq";
import { Button } from "@/components/ui/button";
import { gbp } from "@/data/packages";
import { breadcrumbLd, faqLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/destinations/$slug")({
  loader: ({ params }) => { const d = getDestination(params.slug); if (!d) throw notFound(); return { d }; },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Destination not found | Holiday Ventures" }, { name: "robots", content: "noindex" }] };
    const { d } = loaderData;
    const crumbs = [{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }, { name: d.name, path: `/destinations/${d.slug}` }];
    return { ...pageMeta({ title: `${d.name} Holidays from the UK | Holiday Ventures`, description: `${d.name} holidays: best time ${d.bestMonths}. ${d.summary}`.slice(0, 158), path: `/destinations/${d.slug}`, image: destImages(d.slug)[0]?.url }), scripts: [ldScript(breadcrumbLd(crumbs)), ldScript(faqLd(destinationFaqs(d)))] };
  },
  component: Page,
});

function Page() {
  const { d } = Route.useLoaderData();
  const crumbs = [{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }, { name: d.name, path: `/destinations/${d.slug}` }];
  const pk = packages.filter((p) => p.destination === d.slug);
  const types = holidayTypes.filter((t) => t.destinations.includes(d.slug));
  const related = destinations.filter((x) => x.region === d.region && x.slug !== d.slug).slice(0, 3);
  const img = destImages(d.slug)[0];
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={d.region} title={`${d.name} holidays`} intro={destinationIntro(d)} image={img?.url} imageAlt={img?.title}>
        <div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="cta" size="xl"><Link to="/enquire" search={{ destination: d.slug }}>Enquire about {d.name}</Link></Button></div>
      </PageHero>
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_360px]">
        <article>
          <Section title={`Why choose ${d.name}?`}>
            <p>{d.summary} It is a strong choice for {d.suits.toLowerCase()}.</p>
            <p>We plan each {d.name} holiday around the things that matter most to you: the right area for your style of trip, hotels that suit your budget, and flight times that work from your nearest UK airport.</p>
          </Section>
          <Section title={`Best time to visit ${d.name}`}>
            <p>The most settled weather is usually <strong>{d.bestMonths}</strong>. Travelling just outside peak months can bring lower prices and quieter hotels, and we'll be honest about the trade-offs for your dates.</p>
          </Section>
          {d.subs.length > 0 && (
            <section className="py-12">
              <h2 className="text-3xl text-primary">Where to stay in {d.name}</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {d.subs.map((s) => (
                  <Link key={s.slug} to="/destinations/$slug/$sub" params={{ slug: d.slug, sub: s.slug }} className="group flex gap-4 rounded-2xl bg-card p-3 shadow-soft hover:-translate-y-0.5 transition">
                    <SmartImg src={subImages(d.slug, s.slug)[0]?.url} alt={s.name} className="h-20 w-24 shrink-0 rounded-xl" />
                    <div><h3 className="font-display text-lg text-primary group-hover:text-accent">{s.name}</h3><p className="text-xs text-muted-foreground line-clamp-2">{s.summary}</p></div>
                  </Link>
                ))}
              </div>
            </section>
          )}
          <Section title={`How booking a ${d.name} holiday works`}>
            <ul>
              <li>Tell us your dates, budget and who's travelling, by enquiry form, phone or WhatsApp.</li>
              <li>A consultant suggests areas, hotels and flights, with a clear quote.</li>
              <li>Adjust anything you like. When you're happy, secure the booking with a deposit.</li>
              <li>You receive your ATOL Certificate and travel documents before departure.</li>
            </ul>
          </Section>
          {types.length > 0 && <p className="text-sm text-muted-foreground">Popular {d.name} holiday styles: {types.map((t, i) => <span key={t.slug}>{i > 0 && ", "}<Link to="/holiday-types/$slug" params={{ slug: t.slug }} className="text-accent hover:underline">{t.name.toLowerCase()}</Link></span>)}.</p>}
        </article>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <KeyFacts facts={[["Flight time", d.flightTime], ["Best months", d.bestMonths], ["Suits", d.suits], ["Starting price", d.priceFrom ? `${gbp(d.priceFrom)} pp` : "On enquiry"]]} />
        </aside>
      </div>
      {pk.length > 0 && (
        <section className="bg-sand/40 py-20"><div className="container-x"><h2 className="text-3xl text-primary">{d.name} holiday packages</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{pk.map((p) => <PackageCard key={p.slug} p={p} />)}</div></div></section>
      )}
      <Faq items={destinationFaqs(d)} title={`${d.name} holiday FAQs`} />
      {related.length > 0 && <section className="container-x pb-8"><h2 className="text-3xl text-primary">More in {d.region}</h2><div className="mt-6 grid gap-6 md:grid-cols-3">{related.map((r) => <DestinationCard key={r.slug} d={r} />)}</div></section>}
      <CtaBand />
    </>
  );
}
