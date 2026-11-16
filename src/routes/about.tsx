import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageMeta({ title: 'About Holiday Ventures | UK Holiday Company', description: 'Holiday Ventures is a UK holiday company in Hayes holding its own ATOL and IATA licences.', path: "/about" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: 'About Holiday Ventures', path: "/about" }]} title={'About Holiday Ventures'} intro={'Holiday Ventures is a UK-based holiday company in Hayes, holding our own ATOL and IATA licences. [Company story, team and experience to be completed by the client.]'} />
      <CtaBand />
    </>
  ),
});
