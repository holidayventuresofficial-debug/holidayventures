import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { SmartImg } from "./Cards";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-cream/75">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3 w-3" />}
            {i === items.length - 1 ? <span aria-current="page" className="text-cream">{c.name}</span> : <a href={c.path} className="hover:text-cream">{c.name}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ title, intro, image, imageAlt, crumbs, eyebrow, children }: { title: string; intro: string; image?: string | undefined; imageAlt?: string | undefined; crumbs: Crumb[]; eyebrow?: string; children?: ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden bg-forest-deep pb-20 pt-40 text-cream md:pt-48">
      {image && <SmartImg src={image} alt={imageAlt ?? title} eager className="absolute inset-0 -z-20 h-full w-full" />}
      {image && <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-fade" />}
      <div className={image ? "sky-copy" : ""}>
      <div className="container-x animate-fade-up">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow mt-6 text-glow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/85">{intro}</p>
        {children}
      </div>
      </div>
    </header>
  );
}

export function KeyFacts({ facts }: { facts: [string, string][] }) {
  return (
    <aside aria-label="Key facts" className="rounded-3xl bg-card p-6 shadow-soft">
      <p className="eyebrow">Key facts</p>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {facts.map(([k, v]) => (
          <div key={k}><dt className="text-xs uppercase tracking-wider text-muted-foreground">{k}</dt><dd className="mt-1 font-medium text-primary">{v}</dd></div>
        ))}
      </dl>
    </aside>
  );
}

export function Section({ title, children, eyebrow, id }: { title: string; children: ReactNode; eyebrow?: string; id?: string }) {
  return (
    <section id={id} className="py-12">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl text-primary">{title}</h2>
      <div className="prose-hv mt-4 text-foreground/85">{children}</div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="container-x my-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-primary px-8 py-14 text-cream md:px-16">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/30 blur-3xl animate-float" aria-hidden />
        <h2 className="max-w-xl text-3xl md:text-4xl">Tell us what you have in mind. We'll shape the rest.</h2>
        <p className="mt-3 max-w-xl text-cream/80">Share your dates, budget and who's travelling. A travel consultant will come back with a tailored quote, usually within one working day.</p>
        <Link to="/enquire" className="mt-8 inline-flex h-12 items-center rounded-full bg-accent px-7 font-medium text-accent-foreground hover:brightness-110">Start your enquiry</Link>
      </div>
    </section>
  );
}
