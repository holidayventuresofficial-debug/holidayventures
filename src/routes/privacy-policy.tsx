import { createFileRoute } from "@tanstack/react-router";
import { CompanyPage } from "@/components/site/CompanyPage";
import { privacyContent } from "@/data/company-pages";
import { breadcrumbLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    ...pageMeta({ title: privacyContent.metaTitle, description: privacyContent.description, path: privacyContent.path }),
    scripts: [ldScript(breadcrumbLd([{ name: "Home", path: "/" }, { name: privacyContent.title, path: privacyContent.path }]))],
  }),
  component: () => <CompanyPage content={privacyContent} />,
});
