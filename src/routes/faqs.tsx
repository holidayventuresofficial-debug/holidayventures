import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/faqs")({
  head: () => pageMeta({ title: 'FAQs | Holiday Ventures', description: 'Answers about booking, ATOL protection, payments and tailoring holidays with Holiday Ventures.', path: "/faqs" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: 'Frequently asked questions', path: "/faqs" }]} title={'Frequently asked questions'} intro={'Answers to common questions about booking, payments and ATOL protection. Full FAQ list coming soon; call 0203 627 9555 for anything urgent.'} />
      <CtaBand />
    </>
  ),
});
