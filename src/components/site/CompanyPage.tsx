import { Link } from "@tanstack/react-router";
import { PageHero } from "./Page";
import { Button } from "@/components/ui/button";
import type { CompanyPageContent } from "@/data/company-pages";

export function CompanyPage({ content }: { content: CompanyPageContent }) {
  return (
    <>
      <PageHero title={content.title} intro={content.intro} crumbs={[{ name: "Home", path: "/" }, { name: content.title, path: content.path }]} />
      <div className="container-x grid gap-10 py-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <aside>
          <nav aria-label="On this page" className="lg:sticky lg:top-28">
            <p className="mb-4 text-sm font-semibold text-primary">On this page</p>
            <ul className="space-y-3 border-l pl-4 text-sm text-muted-foreground">
              {content.sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="hover:text-accent">{section.title}</a></li>)}
            </ul>
          </nav>
        </aside>
        <article className="min-w-0 max-w-3xl">
          {content.updated && <p className="mb-8 text-sm text-muted-foreground">Last updated: {content.updated}</p>}
          {content.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 border-b pb-9 [&+section]:pt-9">
              <h2 className="text-2xl leading-snug text-primary md:text-3xl">{section.title}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-foreground/85">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul className="list-disc space-y-2 pl-5">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              </div>
              {section.links && <ul className="mt-5 flex flex-col gap-3 text-sm">{section.links.map((link) => <li key={link.href}><a href={link.href} className="break-words font-medium text-primary underline underline-offset-4 hover:text-accent" {...(link.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{link.label} {link.href.startsWith("https:") ? "↗" : "→"}</a></li>)}</ul>}
            </section>
          ))}
          <div className="flex flex-wrap gap-3 pt-8">
            <Button asChild variant="forest"><Link to="/contact">Contact our travel team</Link></Button>
            <Button asChild variant="outline"><Link to="/faqs">General FAQs</Link></Button>
          </div>
        </article>
      </div>
    </>
  );
}
