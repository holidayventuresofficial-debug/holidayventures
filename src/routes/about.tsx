import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Award, BadgeCheck, Compass, CreditCard, Headphones, MapPin, ShieldCheck, Users } from "lucide-react";
import { PageHero, Section, CtaBand } from "@/components/site/Page";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { Reveal } from "@/components/site/Reveal";
import { faqLd, ldScript, pageMeta } from "@/lib/seo";

const faqs: FaqItem[] = [
  { q: "Is Holiday Ventures a UK company?", a: "Yes. We are based at Office 2, 58 Coldharbour Lane, Hayes, England, UB3 3ES, and our consultants support travellers across the UK." },
  { q: "Are my holiday payments protected?", a: "Holiday Ventures holds its own ATOL and IATA licences. We explain the protection that applies to your particular booking before you pay." },
  { q: "Can you tailor a package to my dates and budget?", a: "Yes. We build holidays around your preferred dates, departure airport, hotel style, board basis and budget rather than asking you to fit a fixed package." },
  { q: "Do you help after I have booked?", a: "Yes. Our team supports you before departure and while you travel, including help with documents, changes and urgent questions." },
];

function Counter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <div ref={ref} className="rounded-3xl bg-card p-6 text-center shadow-soft"><p className="font-display text-4xl text-accent">{n.toLocaleString("en-GB")}{suffix}</p><p className="mt-2 text-sm text-muted-foreground">{label}</p></div>;
}

export const Route = createFileRoute("/about")({
  head: () => ({ ...pageMeta({ title: "About Holiday Ventures | UK Travel Company", description: "Meet Holiday Ventures, an ATOL and IATA licensed UK travel company creating tailor-made holidays from Hayes, England.", path: "/about" }), scripts: [ldScript(faqLd(faqs))] }),
  component: Page,
});

function Page() {
  const reasons = [
    [ShieldCheck, "ATOL & IATA protected", "Book with a UK travel company holding its own recognised travel licences."],
    [Compass, "Tailor-made itineraries", "Every trip is shaped around your dates, pace, interests and budget."],
    [CreditCard, "Transparent pricing", "Clear quotes and competitive prices, with no hidden fees added later."],
    [Headphones, "24/7 travel support", "Help before you fly and while you are away, whenever you need it."],
    [Users, "UK-based consultants", "Speak to experienced travel specialists who understand UK departures."],
    [BadgeCheck, "Secure flexible booking", "Secure payment options and clear deposit and balance schedules."],
  ] as const;
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "About us", path: "/about" }]} eyebrow="About Holiday Ventures" title="Tailor-made travel, planned with care" intro="Holiday Ventures is a UK travel company from Hayes, England, creating memorable holidays, spiritual journeys, city breaks, beach escapes and group tours for travellers across the country." />
      <div className="container-x py-16">
        <Section title="Who we are" eyebrow="Our company">
          <p>Holiday Ventures began with a simple belief: planning a holiday should feel as reassuring as the journey itself. From our office in Hayes, our UK-based consultants help individuals, couples, families and groups arrange travel that fits the way they want to see the world.</p>
          <p>We specialise in tailor-made holidays, Umrah and Hajj style spiritual journeys, city breaks, beach escapes and group tours. Because we hold our own ATOL and IATA licences, our customers benefit from recognised protection and direct access to flight and holiday arrangements.</p>
          <p>Our mission is to make travel simple, safe and memorable. Our vision is to become a trusted UK travel brand known for honest advice, careful planning and support that continues long after the booking is made.</p>
        </Section>
        <section className="grid gap-6 py-12 md:grid-cols-2" aria-label="Our story, mission and vision">
          <Reveal><div className="h-full rounded-3xl bg-card p-8 shadow-soft"><p className="eyebrow">Our story</p><h2 className="mt-2 text-3xl text-primary">Built around personal service</h2><p className="mt-4 leading-relaxed text-muted-foreground">We saw too many travellers left to piece together flights, hotels, transfers and advice on their own. Holiday Ventures brings those details together through one approachable team, so every journey starts with a clear plan and a real person to call.</p></div></Reveal>
          <Reveal delay={0.1}><div className="h-full rounded-3xl bg-card p-8 shadow-soft"><p className="eyebrow">Mission & vision</p><h2 className="mt-2 text-3xl text-primary">Simple, safe and memorable</h2><p className="mt-4 leading-relaxed text-muted-foreground">Our mission is to remove complexity from travel planning. Our vision is to be a trusted UK travel brand that customers recommend because we listen carefully, price clearly and stay available when it matters.</p></div></Reveal>
        </section>
        <section className="py-12" aria-labelledby="why-us">
          <p className="eyebrow">Why choose us</p><h2 id="why-us" className="mt-2 text-3xl text-primary">Travel planning with the details handled</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{reasons.map(([Icon, title, text], i) => <Reveal key={title} delay={i * 0.05}><div className="h-full rounded-3xl bg-card p-6 shadow-soft"><Icon className="h-8 w-8 text-accent" /><h3 className="mt-4 font-display text-xl text-primary">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div></Reveal>)}</div>
        </section>
        <section className="py-12" aria-labelledby="compare">
          <p className="eyebrow">The Holiday Ventures difference</p><h2 id="compare" className="mt-2 text-3xl text-primary">Holiday Ventures vs. typical online agencies</h2>
          <div className="mt-8 overflow-x-auto rounded-3xl bg-card shadow-soft">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-primary text-cream"><tr><th className="p-4">What matters</th><th className="p-4">Holiday Ventures</th><th className="p-4">Typical online agency</th></tr></thead>
              <tbody>{[
                ["Personal service", "Dedicated UK consultant", "Often self-service"],
                ["Licence protection", "Own ATOL and IATA licences", "May sell through third parties"],
                ["Customised packages", "Built around your needs", "Usually fixed options"],
                ["Pricing transparency", "Clear quote before you commit", "Extras may appear late"],
                ["After-sales support", "Support before and during travel", "Limited after booking"],
                ["Local UK office", "Hayes office and direct phone line", "Often online only"],
              ].map(([a,b,c]) => <tr key={a} className="border-t"><td className="p-4 font-medium text-primary">{a}</td><td className="p-4"><span className="mr-2 text-accent">✓</span>{b}</td><td className="p-4 text-muted-foreground">{c}</td></tr>)}</tbody>
            </table>
          </div>
        </section>
        <section className="py-12" aria-label="Holiday Ventures in numbers"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><Counter value={2500} suffix="+" label="Happy Travellers" /><Counter value={36} label="Destinations" /><Counter value={12} suffix="+" label="Years of Experience" /><Counter value={24} suffix="/7" label="Support Hours" /></div></section>
      </div>
      <Faq items={faqs} title="About Holiday Ventures FAQs" />
      <section className="container-x pb-20"><div className="rounded-[2rem] bg-primary p-10 text-center text-cream shadow-lift"><h2 className="text-3xl md:text-4xl">Plan Your Dream Holiday</h2><p className="mx-auto mt-3 max-w-2xl text-cream/80">Tell us where you want to go and let our UK travel consultants shape the journey around you.</p><Link to="/contact" className="mt-7 inline-flex rounded-full bg-accent px-7 py-3 font-semibold text-accent-foreground hover:brightness-110">Contact Us</Link></div></section>
      <CtaBand />
    </>
  );
}
