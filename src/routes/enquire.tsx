import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { PageHero, KeyFacts } from "@/components/site/Page";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { site, whatsappUrl } from "@/data/site";
import { breadcrumbLd, faqLd, ldScript, pageMeta } from "@/lib/seo";

const crumbs = [{ name: "Home", path: "/" }, { name: "Enquire now", path: "/enquire" }];
const faqs: FaqItem[] = [
  { q: "Is there any obligation when I enquire?", a: "No. An enquiry simply lets us prepare options and a quote. Nothing is booked until you confirm and pay a deposit." },
  { q: "How quickly will you reply?", a: "Usually within one working day. For urgent or last-minute trips, call us on 0203 627 9555." },
  { q: "What details should I include?", a: "Rough dates, number of nights, who's travelling (with children's ages), your departure airport and a budget range help us quote accurately." },
];

export const Route = createFileRoute("/enquire")({
  validateSearch: (s) => z.object({ destination: z.string().optional() }).parse(s),
  head: () => ({ ...pageMeta({ title: "Enquire Now | Holiday Ventures", description: "Tell us about your ideal holiday and a UK-based travel consultant will reply with tailored options and a quote, usually within one working day.", path: "/enquire" }), scripts: [ldScript(breadcrumbLd(crumbs)), ldScript(faqLd(faqs))] }),
  component: Page,
});

function Page() {
  const { destination } = Route.useSearch();
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Enquire" title="Start planning your holiday" intro="Fill in the form and a travel consultant will contact you, usually within one working day, with suggested options and a clear quote. There's no obligation to book." />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_340px]">
        <EnquiryForm defaultDestination={destination ?? ""} />
        <aside className="space-y-6">
          <KeyFacts facts={[["Reply time", "Usually 1 working day"], ["Cost to enquire", "Free"], ["Protection", "ATOL & IATA licensed"], ["Support", "24/7 while you travel"]]} />
          <div className="space-y-3 rounded-3xl bg-card p-6 text-sm shadow-soft">
            <p className="font-display text-lg text-primary">Prefer to talk?</p>
            <a href={`tel:${site.phoneIntl}`} className="flex items-center gap-2 text-primary"><Phone className="h-4 w-4 text-accent" />{site.phone}</a>
            <a href={whatsappUrl()} className="flex items-center gap-2 text-primary"><MessageCircle className="h-4 w-4 text-accent" />WhatsApp</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-primary"><Mail className="h-4 w-4 text-accent" />{site.email}</a>
          </div>
        </aside>
      </div>
      <Faq items={faqs} title="Enquiry FAQs" />
    </>
  );
}
