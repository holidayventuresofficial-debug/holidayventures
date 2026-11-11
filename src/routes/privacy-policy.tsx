import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageMeta({ title: 'Privacy Policy | Holiday Ventures', description: 'How Holiday Ventures collects, uses and protects your personal data.', path: "/privacy-policy" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: 'Privacy policy', path: "/privacy-policy" }]} title={'Privacy policy'} intro={'[Privacy policy text TBC by the client.]'} />
      <CtaBand />
    </>
  ),
});
