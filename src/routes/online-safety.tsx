import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/online-safety")({
  head: () => pageMeta({ title: 'Online Safety Notice | Holiday Ventures', description: 'How to recognise genuine Holiday Ventures communications and avoid travel fraud.', path: "/online-safety" }),
  component: () => (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: 'Online safety notice', path: "/online-safety" }]} title={'Online safety notice'} intro={'We will never ask you to pay into a personal bank account or share card details by email. If in doubt, call us on 0203 627 9555. [Full notice TBC]'} />
      <CtaBand />
    </>
  ),
});
