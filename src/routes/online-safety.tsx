import { createFileRoute } from "@tanstack/react-router";
import { CompanyPage } from "@/components/site/CompanyPage";
import { safetyContent } from "@/data/company-pages";
import { breadcrumbLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/online-safety")({
  head: () => ({
    ...pageMeta({ title: safetyContent.metaTitle, description: safetyContent.description, path: safetyContent.path }),
    scripts: [ldScript(breadcrumbLd([{ name: "Home", path: "/" }, { name: safetyContent.title, path: safetyContent.path }]))],
  }),
  component: () => <CompanyPage content={safetyContent} />,
});
