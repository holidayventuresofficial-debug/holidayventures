import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta({ title: 'Contact Holiday Ventures | 0203 627 9555', description: 'Call 0203 627 9555 or email info@holidayventures.co.uk. Office 2, 58 Coldharbour Lane, Hayes, UB3 3ES.', path: "/contact" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: 'Contact us', path: "/contact" }]} title={'Contact us'} intro={'Call 0203 627 9555, email info@holidayventures.co.uk, or write to Office 2, 58 Coldharbour Lane, Hayes, England, UB3 3ES. Please contact us to arrange a visit.'} />
      <CtaBand />
    </>
  ),
});
