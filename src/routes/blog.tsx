import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/blog")({
  head: () => pageMeta({ title: 'Travel Blog | Holiday Ventures', description: 'Practical travel guides from Holiday Ventures: best times to visit, honeymoon planning and choosing trip styles.', path: "/blog" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: 'Travel blog', path: "/blog" }]} title={'Travel blog'} intro={'Practical guides for planning holidays from the UK. Articles by the Holiday Ventures editorial team are coming soon.'} />
      <CtaBand />
    </>
  ),
});
