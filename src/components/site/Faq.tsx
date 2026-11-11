import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type FaqItem = { q: string; a: string };

export function Faq({ items, title = "Frequently asked questions" }: { items: FaqItem[]; title?: string }) {
  return (
    <section className="py-20" aria-labelledby="faq-h">
      <div className="container-x max-w-3xl">
        <p className="eyebrow">FAQs</p>
        <h2 id="faq-h" className="mt-2 text-3xl text-primary md:text-4xl">{title}</h2>
        <Accordion type="single" collapsible className="mt-8">
          {items.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left font-display text-lg text-primary">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
