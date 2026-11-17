import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero, CtaBand } from "@/components/site/Page";
import { PackageCard } from "@/components/site/Cards";
import { blogPosts, getPost, readMinutes } from "@/data/blog";
import { destImages, getDestination } from "@/data/destinations";
import { packages } from "@/data/packages";
import { breadcrumbLd, ldScript, pageMeta } from "@/lib/seo";
import { site } from "@/data/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => { const post = getPost(params.slug); if (!post) throw notFound(); return { post }; },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Guide not found | Holiday Ventures" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.post;
    const img = destImages(p.destinationSlug)[0]?.url;
    const base = pageMeta({ title: `${p.title} | Holiday Ventures`, description: p.description, path: `/blog/${p.slug}`, image: img, type: "article" });
    return {
      ...base,
      scripts: [
        ldScript({ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, datePublished: p.published, image: img, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: `${site.url}/blog/${p.slug}` }),
        ldScript(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Travel blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }])),
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { post: p } = Route.useLoaderData();
  const dest = getDestination(p.destinationSlug);
  const related = packages.filter((x) => p.packageSlugs.includes(x.slug) || x.destination === p.destinationSlug).slice(0, 3);
  const more = blogPosts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Travel blog", path: "/blog" }, { name: p.country, path: `/blog/${p.slug}` }]} eyebrow={`${p.category} · ${readMinutes(p)} min read`} title={p.title} intro={p.intro} image={destImages(p.destinationSlug)[0]?.url} imageAlt={`${p.country} holiday`} />
      <article className="container-x max-w-3xl py-16">
        <p className="text-sm text-muted-foreground">Published {new Date(p.published).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} by the Holiday Ventures team</p>
        <div className="prose-hv mt-6">
          {p.sections.map((s) => (
            <section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((t, i) => <p key={i} className="mt-4 leading-relaxed text-foreground/85">{t}</p>)}</section>
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-secondary p-6">
          <p className="font-display text-2xl text-primary">Planning a trip to {p.country}?</p>
          <p className="mt-2 text-muted-foreground">Our UK team can tailor flights, hotels and transfers around your dates.</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
            {dest && <Link to="/destinations/$slug" params={{ slug: dest.slug }} className="text-accent">{dest.name} holidays →</Link>}
            <Link to="/enquire" className="text-accent">Make an enquiry →</Link>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="bg-sand/40 py-16"><div className="container-x"><h2 className="text-3xl text-primary">Related holidays</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{related.map((x) => <PackageCard key={x.slug} p={x} />)}</div></div></section>
      )}
      <section className="py-16"><div className="container-x"><h2 className="text-3xl text-primary">More travel guides</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">{more.map((x) => <li key={x.slug}><Link to="/blog/$slug" params={{ slug: x.slug }} className="block rounded-2xl border border-border p-5 hover:border-accent"><span className="text-xs uppercase tracking-widest text-accent">{x.country}</span><span className="mt-1 block text-lg text-primary">{x.title}</span></Link></li>)}</ul>
      </div></section>
      <CtaBand />
    </>
  );
}
