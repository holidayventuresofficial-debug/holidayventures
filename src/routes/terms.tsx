import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Page";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageMeta({ title: 'Terms & Conditions | Holiday Ventures', description: 'Booking terms and conditions for Holiday Ventures holidays.', path: "/terms" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Terms & Conditions", path: "/terms" }]} title="Terms & Conditions" intro="Please obtain and read the approved booking terms for your chosen travel arrangements before confirming or paying for a holiday." />
      <article className="container-x max-w-3xl space-y-6 py-14 leading-relaxed text-foreground/85">
        <h2 className="text-3xl text-primary">Request your booking terms</h2>
        <p>Holiday Ventures has approved booking terms. Contact our team for a copy applicable to your quote or booking. Your written documentation should identify the contracting organiser or supplier, included services, payment requirements and the conditions for changes or cancellation.</p>
        <p>Do not assume that every holiday has the same deposit, balance deadline or cancellation charges. Ask us to explain any condition you are unsure about before you commit. An enquiry alone does not reserve travel services.</p>
        <p>Nothing on this website removes consumer rights that cannot lawfully be excluded. Keep the terms and booking confirmation supplied for your trip.</p>
        <div className="flex flex-wrap gap-3"><Button asChild variant="forest"><a href={`mailto:${site.email}?subject=Booking%20terms%20request`}>Request approved terms</a></Button><Button asChild variant="outline"><Link to="/contact">Contact our team</Link></Button></div>
      </article>
    </>
  ),
});
