import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { PageHero, CtaBand } from "@/components/site/Page";
import { SmartImg } from "@/components/site/Cards";
import { blogPosts, blogCategories, readMinutes } from "@/data/blog";
import { destImages } from "@/data/destinations";
import { ldScript, pageMeta } from "@/lib/seo";
import { site } from "@/data/site";

export const Route = createFileRoute("/blog/")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({
    ...pageMeta({ title: "Travel Blog & Destination Guides | Holiday Ventures", description: "Practical UK travel guides to the Maldives, Thailand, Dubai, Bali, Japan and more: best times to visit, flight times, entry tips and planning advice.", path: "/blog" }),
    scripts: [ldScript({ "@context": "https://schema.org", "@type": "Blog", name: "Holiday Ventures Travel Blog", url: `${site.url}/blog`, blogPost: blogPosts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}`, datePublished: p.published })) })],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const { category } = Route.useSearch();
  const list = category ? blogPosts.filter((p) => p.category === category) : blogPosts;
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Travel blog", path: "/blog" }]} title="Travel blog" intro="Destination guides for planning holidays from the UK: when to go, how long to fly, what to budget for and how to get the most from your trip." />
      <section className="py-16">
        <div className="container-x">
          <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
            <Link to="/blog" search={{ category: undefined }} className={`rounded-full px-4 py-2 text-sm font-medium ${!category ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>All guides</Link>
            {blogCategories.map((c) => (
              <Link key={c} to="/blog" search={{ category: c }} className={`rounded-full px-4 py-2 text-sm font-medium ${category === c ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{c}</Link>
            ))}
          </nav>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <article key={p.slug} className="overflow-hidden rounded-3xl border border-border bg-card">
                <Link to="/blog/$slug" params={{ slug: p.slug }} className="group block">
                  <div className="aspect-[16/10] overflow-hidden"><SmartImg src={destImages(p.destinationSlug)[0]?.url} alt={`${p.country} travel guide`} className="h-full w-full transition-transform duration-700 group-hover:scale-105" /></div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-widest text-accent">{p.category} · {p.country}</p>
                    <h2 className="mt-2 text-xl leading-snug text-primary">{p.title}</h2>
                    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.description}</p>
                    <p className="mt-4 text-xs text-muted-foreground">{new Date(p.published).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {readMinutes(p)} min read</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
