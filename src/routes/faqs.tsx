import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Page";
import { Button } from "@/components/ui/button";
import { generalFaqGroups } from "@/data/general-faqs";
import { breadcrumbLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/faqs")({
  head: () => ({ ...pageMeta({ title: "Holiday Booking FAQs | Holiday Ventures", description: "Answers to common questions about tailor-made holidays, prices, deposits, cancellations, ATOL protection, travel documents and contacting Holiday Ventures.", path: "/faqs" }), scripts: [ldScript(breadcrumbLd([{ name: "Home", path: "/" }, { name: "General FAQs", path: "/faqs" }]))] }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "General FAQs", path: "/faqs" }]} title="Frequently Asked Questions" intro="Clear answers about planning a tailor-made holiday, understanding your quote and preparing to travel. For advice about a specific booking, contact our team with your enquiry or booking reference." />
      <div className="container-x max-w-4xl py-12">
        <nav aria-label="FAQ topics" className="mb-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-primary">{generalFaqGroups.map((group) => <a key={group.id} href={`#${group.id}`} className="underline underline-offset-4">{group.title}</a>)}</nav>
        {generalFaqGroups.map((group) => <section key={group.id} id={group.id} className="scroll-mt-28 pb-12"><h2 className="mb-5 text-3xl text-primary">{group.title}</h2>{group.items.map((item) => <details key={item.q} className="group border-b py-5"><summary className="cursor-pointer pr-4 font-medium text-primary">{item.q}</summary><p className="mt-4 max-w-3xl leading-relaxed text-foreground/85">{item.a}</p></details>)}</section>)}
        <div className="flex flex-wrap gap-3"><Button asChild variant="forest"><Link to="/enquire">Request a holiday quote</Link></Button><Button asChild variant="outline"><Link to="/contact">Contact our team</Link></Button><Button asChild variant="link"><Link to="/terms">Booking terms</Link></Button><Button asChild variant="link"><Link to="/privacy-policy">Privacy policy</Link></Button></div>
      </div>
    </>
  ),
});
