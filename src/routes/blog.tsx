import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { articles, articleCategories } from "@/data/blog";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/blog")({
  head: () => pageMeta({ title: "Travel Guides & Holiday Ideas | Holiday Ventures", description: "Explore expert holiday guides to the Maldives, Thailand, Dubai, Bali, the USA and more. Find destination advice from Holiday Ventures.", path: "/blog" }),
  component: BlogRoute,
});

function BlogRoute() {
  const showingGuide = useRouterState({ select: (state) => state.matches.some((match) => match.routeId === "/blog/$slug") });
  return showingGuide ? <Outlet /> : <BlogIndex />;
}

function BlogIndex() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => articles.filter((item) => {
    const matchesCategory = category === "All" || item.region === category;
    const term = query.trim().toLowerCase();
    const matchesSearch = !term || `${item.destinationName} ${item.title} ${item.excerpt}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  }), [category, query]);

  return (
    <>
      <header className="bg-forest-deep pb-16 pt-36 text-cream md:pt-44">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-xs text-cream/70"><Link to="/">Home</Link><span className="mx-2">/</span><span aria-current="page">Travel guides</span></nav>
          <p className="eyebrow mt-6 text-glow">The Holiday Ventures journal</p>
          <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl">Ideas for your next journey</h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/80">Destination guides, seasonal advice and practical ideas for making more of your time away.</p>
        </div>
      </header>
      <section className="container-x py-12" aria-label="Filter travel guides">
        <label className="relative block max-w-lg">
          <span className="sr-only">Search travel guides</span>
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search destinations and ideas" className="h-12 w-full rounded-lg border border-input bg-card pl-11 pr-4 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" />
        </label>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter by region">
          {articleCategories.map((item) => <Button key={item} type="button" size="sm" variant={category === item ? "forest" : "outline"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</Button>)}
        </div>
        <p className="mt-6 text-sm text-muted-foreground" role="status">{filtered.length} travel {filtered.length === 1 ? "guide" : "guides"}</p>
        {filtered.length > 0 ? (
          <div className="mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article key={item.slug} className="group overflow-hidden rounded-lg border bg-card transition hover:-translate-y-1 hover:shadow-lift">
                <Link to="/blog/$slug" params={{ slug: item.slug }} className="block">
                  <img src={item.image} alt={item.imageAlt} width={1920} height={1080} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  <div className="p-5">
                    <p className="eyebrow">{item.region}</p>
                    <h2 className="mt-2 text-2xl text-primary group-hover:text-accent">{item.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p>
                    <p className="mt-5 text-sm font-semibold text-accent">Read the guide <span aria-hidden>→</span></p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : <p className="mt-8 rounded-lg border border-dashed p-8 text-muted-foreground">No guides match that search. Try another destination or region.</p>}
      </section>
    </>
  );
}