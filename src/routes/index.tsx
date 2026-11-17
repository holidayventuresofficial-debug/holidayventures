import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, Hotel, UtensilsCrossed, Sparkles, Heart, UserRound, BadgePoundSterling, Route as RouteIcon, Facebook, Instagram, Youtube } from "lucide-react";
import { toast } from "sonner";
import { GlobeHero } from "@/components/globe/GlobeHero";
import { TrustStrip } from "@/components/site/TrustBadges";
import { PackageCard, DestinationCard, SmartImg } from "@/components/site/Cards";
import { Reveal } from "@/components/site/Reveal";
import { Testimonials } from "@/components/site/Testimonials";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { PanoSwitcher } from "@/components/pano/PanoSwitcher";
import { Button } from "@/components/ui/button";
import { packages } from "@/data/packages";
import { destinations, popularSlugs } from "@/data/destinations";
import { holidayTypes, needsSlugs, typeImages } from "@/data/holidayTypes";
import { site } from "@/data/site";
import { faqLd, ldScript, pageMeta } from "@/lib/seo";

const faqs: FaqItem[] = [
  { q: "Are Holiday Ventures holidays ATOL protected?", a: "Yes. We hold our own ATOL licence, so flight-inclusive packages booked with us are financially protected. You receive an ATOL Certificate when you book." },
  { q: "Can I change the hotels or nights in a package?", a: "Yes. Every package is a starting point. We can change hotels, room types, board basis, nights and departure airport, and requote before you commit." },
  { q: "What happens after I send an enquiry?", a: "A travel consultant reviews your details and contacts you, usually within one working day, with suggested options and a clear quote. Nothing is booked until you confirm." },
  { q: "Do prices include flights?", a: "Most of our packages include return flights and transfers. Each package lists exactly what is included, and the price shown is the starting price per person, per couple or per family as stated." },
  { q: "Can I pay in instalments?", a: "Many bookings can be secured with a deposit and paid off in stages before departure. Your consultant will explain the payment schedule for your trip." },
];

export const Route = createFileRoute("/")({
  head: () => {
    const m = pageMeta({ title: "Holiday Ventures | Tailor-made Holidays from the UK", description: "ATOL & IATA licensed UK tour operator. Tailor-made holidays to the Maldives, Thailand, USA and 30+ destinations, with flights and transfers.", path: "/" });
    return { ...m, scripts: [ldScript(faqLd(faqs))] };
  },
  component: Home,
});

const whyItems = [
  { icon: Hotel, title: "Handpicked hotels", text: "We recommend hotels we know suit your style and budget, not simply the first result." },
  { icon: UtensilsCrossed, title: "Dining your way", text: "Room-only, half board or all-inclusive: we explain the trade-offs so you choose with confidence." },
  { icon: Sparkles, title: "Room upgrades", text: "Where offers allow, we look for upgrade opportunities and special-occasion extras." },
  { icon: Heart, title: "Adults-only stays", text: "Quiet resorts for couples and friends, clearly flagged when you compare options." },
  { icon: UserRound, title: "Personal service", text: "One consultant from first enquiry to return, reachable by phone, email or WhatsApp." },
  { icon: BadgePoundSterling, title: "Value deals", text: "We combine flights, hotels and transfers to find sensible prices, then show you what's included." },
  { icon: RouteIcon, title: "Twin & multi-centre", text: "City-and-beach or island-to-island trips, with the connections between stops arranged." },
];

function Home() {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => rail.current?.scrollBy({ left: d * 380, behavior: "smooth" });
  const popular = popularSlugs.map((s) => destinations.find((d) => d.slug === s)!);
  const gridTypes = holidayTypes.filter((t) => t.group === "Style").slice(0, 8);

  return (
    <>
      <GlobeHero />
      <TrustStrip />

      <section className="py-24" aria-labelledby="pkg-h">
        <div className="container-x">
          <Reveal className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Featured holiday packages</p>
              <h2 id="pkg-h" className="mt-2 max-w-xl text-4xl text-primary md:text-5xl">Ready-made trips, shaped around you</h2>
            </div>
            <div className="hidden gap-2 md:flex">
              <button onClick={() => scroll(-1)} aria-label="Previous packages" className="grid h-12 w-12 place-items-center rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-cream"><ArrowLeft className="h-5 w-5" /></button>
              <button onClick={() => scroll(1)} aria-label="Next packages" className="grid h-12 w-12 place-items-center rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-cream"><ArrowRight className="h-5 w-5" /></button>
            </div>
          </Reveal>
        </div>
        <div ref={rail} className="container-x mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 [scrollbar-width:none]">
          {packages.map((p) => <div key={p.slug} className="w-[85%] shrink-0 snap-start sm:w-[360px]"><PackageCard p={p} /></div>)}
        </div>
        <div className="container-x"><Link to="/special-offers" className="text-sm font-semibold text-accent">See all holiday deals →</Link></div>
      </section>

      <section className="bg-sand/40 py-24" aria-labelledby="dest-h">
        <div className="container-x">
          <Reveal><p className="eyebrow">Popular destinations</p><h2 id="dest-h" className="mt-2 text-4xl text-primary md:text-5xl">Where UK travellers are heading</h2></Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((d, i) => <Reveal key={d.slug} delay={i * 0.08} className={i % 3 === 1 ? "lg:translate-y-10" : ""}><DestinationCard d={d} tall /></Reveal>)}
          </div>
          <div className="mt-20 text-center"><Button asChild variant="forest" size="xl"><Link to="/destinations">Explore all {destinations.length} destinations</Link></Button></div>
        </div>
      </section>

      <section className="py-24" aria-labelledby="types-h">
        <div className="container-x">
          <Reveal><p className="eyebrow">Holiday types</p><h2 id="types-h" className="mt-2 text-4xl text-primary md:text-5xl">Choose the kind of trip first</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">Not sure where to go? Start with how you want to travel and we'll suggest destinations that fit.</p></Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gridTypes.map((t, i) => (
              <Reveal key={t.slug} delay={i * 0.05}>
                <Link to="/holiday-types/$slug" params={{ slug: t.slug }} className="group block overflow-hidden rounded-3xl border border-border bg-card">
                  <div className="aspect-square overflow-hidden"><SmartImg src={typeImages(t.slug)[0]?.url} alt={`${t.name} holidays`} className="h-full w-full transition-transform duration-[2s] group-hover:scale-105" /></div>
                  <div className="p-4"><h3 className="text-xl text-primary">{t.name}</h3><p className="text-xs text-muted-foreground">Tailored quote</p></div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Link to="/holiday-types" className="mt-8 inline-block text-sm font-semibold text-accent">All {holidayTypes.length} holiday types →</Link>
        </div>
      </section>

      <section className="bg-forest-deep py-24 text-cream" aria-labelledby="pano-h">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow text-glow">360° experience</p>
            <h2 id="pano-h" className="mt-2 text-4xl md:text-5xl">Step inside your holiday</h2>
            <p className="mt-4 text-cream/75">Switch between destinations and look around before you book. Drag to explore and open full screen for the full effect. Resort and villa tours are added to package pages as they become available.</p>
          </Reveal>
          <Reveal delay={0.1}><PanoSwitcher /></Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden py-24" aria-labelledby="why-h">
        <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl animate-float" aria-hidden />
        <div className="container-x">
          <Reveal className="max-w-2xl"><p className="eyebrow">Why Holiday Ventures</p><h2 id="why-h" className="mt-2 text-4xl text-primary md:text-5xl">Planned by people, protected by licence</h2>
            <p className="mt-4 text-muted-foreground">We're a UK holiday company holding our own ATOL and IATA licences. That means we issue flights ourselves and your flight-inclusive package is financially protected.</p></Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyItems.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="h-full rounded-3xl glass p-6 shadow-soft">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-cream shadow-lift animate-float" style={{ animationDelay: `${i * 0.7}s` }}><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-xl text-primary">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/40 py-24" aria-labelledby="need-h">
        <div className="container-x">
          <Reveal><p className="eyebrow">Holidays for every need</p><h2 id="need-h" className="mt-2 text-4xl text-primary md:text-5xl">From bank holidays to honeymoons</h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {needsSlugs.map((s, i) => { const t = holidayTypes.find((h) => h.slug === s)!; return (
              <Reveal key={s} delay={i * 0.06}>
                <Link to="/holiday-types/$slug" params={{ slug: s }} className="group flex items-center gap-5 rounded-3xl border border-border bg-card p-4 transition hover:-translate-y-1">
                  <SmartImg src={typeImages(s)[0]?.url} alt={`${t.name} holidays`} className="h-24 w-24 shrink-0 rounded-2xl" />
                  <div><h3 className="text-xl text-primary group-hover:text-accent">{t.name}</h3><p className="mt-1 text-sm text-muted-foreground">{t.summary}</p></div>
                </Link>
              </Reveal>); })}
            <Reveal><Link to="/holiday-types/$slug" params={{ slug: "school-holidays" }} className="flex h-full items-center rounded-3xl border border-dashed border-primary/30 p-6 text-primary hover:border-accent">Bank holiday & school holiday ideas →</Link></Reveal>
          </div>
        </div>
      </section>

      <Testimonials />
      <Faq items={faqs} />

      <section className="pb-24" aria-labelledby="news-h">
        <div className="container-x">
          <div className="grid items-center gap-8 rounded-[2rem] bg-primary p-8 text-cream md:grid-cols-2 md:p-14">
            <div><h2 id="news-h" className="text-3xl md:text-4xl">Travel ideas, now and then</h2><p className="mt-2 text-cream/75">Occasional emails with new packages and seasonal offers. Unsubscribe any time.</p>
              <div className="mt-5 flex gap-3">{[[Facebook, site.social.facebook, "Facebook"], [Instagram, site.social.instagram, "Instagram"], [Youtube, site.social.youtube, "YouTube"]].map(([I, h, l]) => { const Icon = I as typeof Facebook; return <a key={l as string} href={h as string} aria-label={l as string} className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 hover:border-accent hover:text-accent"><Icon className="h-4 w-4" /></a>; })}</div></div>
            <form onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; const em = new FormData(f).get("email") as string; if (!/^\S+@\S+\.\S+$/.test(em)) { toast.error("Please enter a valid email"); return; } f.reset(); toast.success("Thanks, you're on the list."); }} className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="nl-email">Email address</label>
              <input id="nl-email" name="email" type="email" placeholder="Your email address" className="h-12 flex-1 rounded-full bg-cream px-5 text-sm text-primary outline-none" />
              <Button type="submit" variant="cta" size="xl">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
