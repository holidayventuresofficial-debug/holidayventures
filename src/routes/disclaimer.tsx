import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  head: () => pageMeta({ title: 'Disclaimer | Holiday Ventures', description: 'Website disclaimer for holidayventures.co.uk.', path: "/disclaimer" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: 'Disclaimer', path: "/disclaimer" }]} title={'Disclaimer'} intro={'[Disclaimer text TBC by the client.]'} />
      <CtaBand />
    </>
  ),
});
