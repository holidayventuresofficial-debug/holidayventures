import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageMeta({ title: 'Terms & Conditions | Holiday Ventures', description: 'Booking terms and conditions for Holiday Ventures holidays.', path: "/terms" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: 'Terms and conditions', path: "/terms" }]} title={'Terms and conditions'} intro={'[Booking terms and conditions TBC by the client.]'} />
      <CtaBand />
    </>
  ),
});
