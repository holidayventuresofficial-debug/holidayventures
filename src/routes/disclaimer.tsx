import { createFileRoute } from "@tanstack/react-router";
import { CompanyPage } from "@/components/site/CompanyPage";
import { disclaimerContent } from "@/data/company-pages";
import { breadcrumbLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    ...pageMeta({ title: disclaimerContent.metaTitle, description: disclaimerContent.description, path: disclaimerContent.path }),
    scripts: [ldScript(breadcrumbLd([{ name: "Home", path: "/" }, { name: disclaimerContent.title, path: disclaimerContent.path }]))],
  }),
  component: () => <CompanyPage content={disclaimerContent} />,
});
