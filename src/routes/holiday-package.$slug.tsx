import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, MessageCircle, Moon } from "lucide-react";
import { getPackage, packageImages, packages, priceLabel, gbp } from "@/data/packages";
import { getDestination } from "@/data/destinations";
import { getType } from "@/data/holidayTypes";
import { packageFaqs } from "@/data/content";
import { Breadcrumbs, KeyFacts, Section } from "@/components/site/Page";
import { PackageCard, SmartImg } from "@/components/site/Cards";
import { Faq } from "@/components/site/Faq";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PanoViewer } from "@/components/pano/PanoViewer";
import { panoramaForDestination } from "@/data/panoramas";
import { AtolMark, IataMark } from "@/components/site/TrustBadges";
import { Button } from "@/components/ui/button";
import { site, whatsappUrl } from "@/data/site";
import { breadcrumbLd, faqLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/holiday-package/$slug")({
  loader: ({ params }) => { const p = getPackage(params.slug); if (!p) throw notFound(); return { p }; },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Package not found | Holiday Ventures" }, { name: "robots", content: "noindex" }] };
    const { p } = loaderData;
    const imgs = packageImages(p.slug);
    const crumbs = [{ name: "Home", path: "/" }, { name: "Special offers", path: "/special-offers" }, { name: p.title, path: `/holiday-package/${p.slug}` }];
    const product = { "@context": "https://schema.org", "@type": "Product", name: p.title, description: p.summary, image: imgs.map((i) => i.url), brand: { "@type": "Brand", name: site.name },
      offers: { "@type": "Offer", price: p.price, priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${site.url}/holiday-package/${p.slug}`, seller: { "@type": "TravelAgency", name: site.name } } };
    const title = `${p.title} | ${p.nights} Nights from ${gbp(p.price)}`;
    return { ...pageMeta({ title: title.length > 60 ? `${p.title} | Holiday Ventures`.slice(0, 60) : title, description: `${p.summary} ${priceLabel(p)}.`.slice(0, 158), path: `/holiday-package/${p.slug}`, image: imgs[0]?.url, type: "product" }), scripts: [ldScript(breadcrumbLd(crumbs)), ldScript(product), ldScript(faqLd(packageFaqs(p)))] };
  },
  component: Page,
});

function Page() {
  const { p } = Route.useLoaderData();
  const imgs = packageImages(p.slug);
  const [active, setActive] = useState(0);
  const dest = getDestination(p.destination)!;
  const related = packages.filter((x) => x.slug !== p.slug && (x.destination === p.destination || x.types.some((t) => p.types.includes(t)))).slice(0, 3);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Special offers", path: "/special-offers" }, { name: p.title, path: `/holiday-package/${p.slug}` }];
  return (
    <>
      <header className="bg-forest-deep pb-12 pt-36 text-cream md:pt-44">
        <div className="container-x">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mt-6 text-glow">{p.location}</p>
          <h1 className="mt-2 max-w-4xl text-4xl md:text-6xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-cream/85">{p.summary} {p.nights} nights, {priceLabel(p).toLowerCase()}, with {p.inclusions.slice(0, 3).join(", ").toLowerCase()}.</p>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-cream"><AtolMark /><IataMark /></div>
        </div>
      </header>
      <section className="container-x -mt-2 pt-10" aria-label="Photo gallery">
        <div className="overflow-hidden rounded-3xl"><SmartImg src={imgs[active]?.url} alt={imgs[active]?.title ?? p.title} eager className="aspect-[16/8] w-full" /></div>
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {imgs.map((im, i) => <li key={im.url}><button onClick={() => setActive(i)} aria-label={`Show photo: ${im.title}`} className={`block overflow-hidden rounded-xl ring-2 transition ${i === active ? "ring-accent" : "ring-transparent"}`}><SmartImg src={im.url} alt={im.title} className="aspect-[4/3] w-full" /></button></li>)}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">Photos: Wikimedia Commons (free licences). {imgs[active]?.title}</p>
      </section>
      <div className="container-x grid gap-12 py-12 lg:grid-cols-[1fr_380px]">
        <article>
          <KeyFacts facts={[["Duration", `${p.nights} nights`], ["Best months", dest.bestMonths], ["Suits", p.types.map((t) => getType(t)?.name).filter(Boolean).slice(0, 3).join(", ")], ["Starting price", priceLabel(p)]]} />
          <Section title="What's included"><ul className="!list-none !pl-0">{p.inclusions.map((i) => <li key={i} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" />{i}</li>)}</ul></Section>
          <Section title="Itinerary"><p>[Day-by-day itinerary TBC.] Your consultant will share a detailed itinerary with your quote, including flight times, check-in dates and transfer arrangements for each stop.</p></Section>
          <Section title="Where you'll stay"><p>{p.hotel}. We can suggest alternatives at different price points if you'd like to compare.</p></Section>
          <section className="py-12"><h2 className="text-3xl text-primary">Look around in 360°</h2><div className="mt-6"><PanoViewer key={p.slug} src={panoramaForDestination(p.destination).src} caption={panoramaForDestination(p.destination).caption} /></div></section>
          <Section title="How booking works"><ol className="list-decimal pl-5"><li>Send an enquiry with your preferred dates and departure airport.</li><li>We confirm live prices and availability, usually within one working day.</li><li>Pay a deposit to secure the booking; you'll get an ATOL Certificate.</li><li>Pay the balance before departure and receive your travel documents.</li></ol></Section>
          <p className="text-sm">More ideas: <Link to="/destinations/$slug" params={{ slug: dest.slug }} className="text-accent hover:underline">{dest.name} holidays</Link>{p.types.slice(0, 3).map((t) => <span key={t}>, <Link to="/holiday-types/$slug" params={{ slug: t }} className="text-accent hover:underline">{getType(t)?.name.toLowerCase()} holidays</Link></span>)}.</p>
        </article>
        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start" id="enquire">
          <div className="rounded-3xl bg-primary p-6 text-cream shadow-lift">
            <p className="flex items-center gap-1.5 text-sm text-cream/75"><Moon className="h-4 w-4" />{p.nights} nights</p>
            <p className="mt-2 font-display text-4xl">{gbp(p.price)}</p><p className="text-sm text-cream/75">from, {p.priceBasis}</p>
            <Button asChild variant="cta" size="xl" className="mt-5 w-full"><a href="#enquiry-form">Enquire Now</a></Button>
            <a href={whatsappUrl(`Hi, I'm interested in ${p.title}`)} target="_blank" rel="noreferrer" className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full border border-cream/30 text-sm hover:bg-cream/10"><MessageCircle className="h-4 w-4" /> WhatsApp us</a>
            <p className="mt-4 text-center text-xs text-cream/70">or call <a href={`tel:${site.phoneIntl}`} className="font-semibold text-cream">{site.phone}</a></p>
          </div>
        </aside>
      </div>
      <section id="enquiry-form" className="bg-sand/40 py-20"><div className="container-x max-w-3xl"><h2 className="text-3xl text-primary">Enquire about this holiday</h2><p className="mt-2 text-muted-foreground">No obligation. We'll reply with live prices for your dates.</p><div className="mt-8"><EnquiryForm defaultDestination={p.destination} packageTitle={p.title} /></div></div></section>
      <Faq items={packageFaqs(p)} title="Package FAQs" />
      {related.length > 0 && <section className="container-x pb-24"><h2 className="text-3xl text-primary">You might also like</h2><div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <PackageCard key={r.slug} p={r} />)}</div></section>}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t bg-cream/95 p-3 backdrop-blur lg:hidden">
        <Button asChild variant="cta" className="h-12 flex-1"><a href="#enquiry-form">Enquire · {gbp(p.price)}</a></Button>
        <a href={whatsappUrl(`Hi, I'm interested in ${p.title}`)} aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-primary text-cream"><MessageCircle className="h-5 w-5" /></a>
      </div>
    </>
  );
}
