import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CalendarDays, Clock3 } from "lucide-react";
import { Faq } from "@/components/site/Faq";
import { Button } from "@/components/ui/button";
import { getArticle, articles } from "@/data/blog";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { site } from "@/data/site";
import { articleCategories } from "@/data/blog";
import { faqLd, ldScript, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Travel guide not found | Holiday Ventures" }, { name: "robots", content: "noindex" }] };
    const { article } = loaderData;
    const path = `/blog/${article.slug}`;
    const articleLd = {
      "@context": "https://schema.org", "@type": "Article", headline: article.title,
      description: article.metaDescription, image: [article.image], datePublished: article.updatedAt,
      dateModified: article.updatedAt, author: { "@type": "Organization", name: site.name },
      publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: `${site.url}${path}`,
    };
    return { ...pageMeta({ title: article.metaTitle, description: article.metaDescription, path, image: article.image, type: "article" }), scripts: [ldScript(articleLd), ldScript(faqLd(article.faqs))] };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const destination = destinations.find((item) => item.slug === article.destinationSlug);
  const packageForDestination = packages.find((item) => item.destination === article.destinationSlug);
  const publishDate = new Date(`${article.updatedAt}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const wordCount = article.sections.flatMap((section) => [section.heading, ...section.paragraphs]).join(" ").split(/\s+/).length;
  const readingMinutes = Math.max(4, Math.ceil(wordCount / 220));
  const crumbs = [{ name: "Home", path: "/" }, { name: "Travel guides", path: "/blog" }, { name: article.destinationName, path: `/blog/${article.slug}` }];

  return (
    <>
      <header className="bg-forest-deep pb-10 pt-36 text-cream md:pt-44">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-xs text-cream/70"><Link to="/">Home</Link><span className="mx-2">/</span><Link to="/blog">Travel guides</Link><span className="mx-2">/</span><span aria-current="page">{article.destinationName}</span></nav>
          <p className="eyebrow mt-6 text-glow">{article.region} · {article.destinationName}</p>
          <h1 className="mt-3 max-w-4xl text-4xl leading-tight md:text-6xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-cream/80">{article.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-cream/70">
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />Updated {publishDate}</span>
            <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4" />{readingMinutes} min read</span>
          </div>
        </div>
      </header>
      <div className="container-x -mt-2 pt-10">
        <img src={article.image} alt={article.imageAlt} width={1920} height={1080} fetchPriority="high" className="aspect-[16/8] w-full rounded-lg object-cover shadow-lift" />
      </div>
      <div className="container-x grid gap-12 py-12 lg:grid-cols-[minmax(0,760px)_300px] lg:justify-between">
        <article className="prose-hv max-w-none">
          <p className="text-lg leading-relaxed text-foreground/85">{article.excerpt}</p>
          {article.sections.map((section) => <section key={section.heading} className="py-5"><h2 className="text-3xl text-primary">{section.heading}</h2>{section.paragraphs.map((paragraph, index) => <p key={`${section.heading}-${index}`} className="mt-4 leading-relaxed text-foreground/85">{paragraph}</p>)}</section>)}
          <p className="mt-4 text-sm text-muted-foreground">Travel details can change. Confirm current travel advice and entry requirements with official sources before departure.</p>
        </article>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="border-l-2 border-accent pl-5">
            <p className="eyebrow">Plan this trip</p>
            {destination && <Link to="/destinations/$slug" params={{ slug: destination.slug }} className="mt-3 block text-lg font-semibold text-primary hover:text-accent">Explore {destination.name} holidays →</Link>}
            <Link to="/special-offers" className="mt-2 block text-sm text-primary hover:text-accent">Browse current holiday packages →</Link>
            {packageForDestination && <Link to="/holiday-package/$slug" params={{ slug: packageForDestination.slug }} className="mt-2 block text-sm text-primary hover:text-accent">See {packageForDestination.title} →</Link>}
          </div>
          <div className="border-t pt-5"><p className="text-sm text-muted-foreground">Want to shape the dates, hotel or route around your plans?</p><Button asChild variant="cta" className="mt-3"><Link to="/enquire">Ask for a tailored quote</Link></Button></div>
        </aside>
      </div>
      <Faq items={article.faqs} title={`${article.destinationName} holiday FAQs`} />
      <nav className="container-x flex flex-wrap items-center justify-between gap-5 py-12" aria-label="Travel guide navigation">
        <Link to="/blog" className="text-sm font-semibold text-accent">← All travel guides</Link>
        <Link to="/destinations" className="text-sm font-semibold text-primary hover:text-accent">Explore destinations</Link>
      </nav>
    </>
  );
}