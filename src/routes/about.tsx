import { createFileRoute } from "@tanstack/react-router";
import { CompanyPage } from "@/components/site/CompanyPage";
import { aboutContent } from "@/data/company-pages";
import { breadcrumbLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageMeta({ title: aboutContent.metaTitle, description: aboutContent.description, path: aboutContent.path }),
    scripts: [ldScript(breadcrumbLd([{ name: "Home", path: "/" }, { name: aboutContent.title, path: aboutContent.path }]))],
  }),
  component: () => <CompanyPage content={aboutContent} />,
});
