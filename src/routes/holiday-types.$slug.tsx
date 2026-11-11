import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { getType, typeImages } from "@/data/holidayTypes";
import { packages } from "@/data/packages";
import { getDestination } from "@/data/destinations";
import { typeFaqs, typeIntro } from "@/data/content";
import { PageHero, KeyFacts, Section, CtaBand } from "@/components/site/Page";
import { PackageCard, DestinationCard } from "@/components/site/Cards";
import { Faq } from "@/components/site/Faq";
import { Button } from "@/components/ui/button";
import { gbp } from "@/data/packages";
import { breadcrumbLd, faqLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/holiday-types/$slug")({
  loader: ({ params }) => { const t = getType(params.slug); if (!t) throw notFound(); return { t }; },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | Holiday Ventures" }, { name: "robots", content: "noindex" }] };
    const { t } = loaderData;
    const crumbs = [{ name: "Home", path: "/" }, { name: "Holiday types", path: "/holiday-types" }, { name: t.name, path: `/holiday-types/${t.slug}` }];
    return { ...pageMeta({ title: `${t.name} Holidays from the UK | Holiday Ventures`, description: `${t.name} holidays: ${t.summary}`.slice(0, 158), path: `/holiday-types/${t.slug}`, image: typeImages(t.slug)[0]?.url }), scripts: [ldScript(breadcrumbLd(crumbs)), ldScript(faqLd(typeFaqs(t)))] };
  },
  component: Page,
});

function Page() {
  const { t } = Route.useLoaderData();
  const crumbs = [{ name: "Home", path: "/" }, { name: "Holiday types", path: "/holiday-types" }, { name: t.name, path: `/holiday-types/${t.slug}` }];
  const pk = packages.filter((p) => p.types.includes(t.slug));
  const dests = t.destinations.map(getDestination).filter((d): d is NonNullable<typeof d> => !!d);
  const from = pk.length ? Math.min(...pk.map((p) => p.price)) : null;
  const img = typeImages(t.slug)[0];
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={`${t.name} holidays`} title={`${t.name} holidays from the UK`} intro={typeIntro(t)} image={img?.url} imageAlt={img?.title}>
        <div className="mt-8"><Button asChild variant="cta" size="xl"><Link to="/enquire">Enquire now</Link></Button></div>
      </PageHero>
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_360px]">
        <article>
          <Section title={`What to expect from a ${t.name.toLowerCase()} holiday`}><p>{t.summary}</p><p>We'll match the trip to your group, whether that means family rooms and sensible flight times, an adults-only resort, or more time in fewer places.</p></Section>
          <Section title="How we tailor it">
            <ul><li>Choose hotels by location, atmosphere and room type, with honest notes on each.</li><li>Pick the board basis that fits how you like to eat.</li><li>Fly from your nearest UK airport where routes allow.</li><li>Add extras such as private transfers, upgrades or special-occasion touches.</li></ul>
          </Section>
          {t.group === "Deals" && <Section title="About our offers"><p>Offer prices depend on availability and can change. The price you see in your written quote is the price you pay, and we'll confirm what's included before you commit.</p></Section>}
        </article>
        <aside className="lg:sticky lg:top-28 lg:self-start"><KeyFacts facts={[["Best months", t.bestMonths], ["Suits", t.suits], ["Destinations", dests.map((d) => d.name).join(", ")], ["Starting price", from ? `${gbp(from)}` : "Tailored quote"]]} /></aside>
      </div>
      {pk.length > 0 && <section className="bg-sand/40 py-20"><div className="container-x"><h2 className="text-3xl text-primary">{t.name} holiday packages</h2><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{pk.map((p) => <PackageCard key={p.slug} p={p} />)}</div></div></section>}
      <section className="container-x py-20"><h2 className="text-3xl text-primary">Top destinations for {t.name.toLowerCase()} holidays</h2><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{dests.map((d) => <DestinationCard key={d.slug} d={d} />)}</div></section>
      <Faq items={typeFaqs(t)} title={`${t.name} holiday FAQs`} />
      <CtaBand />
    </>
  );
}
