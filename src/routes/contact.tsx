import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/site/Page";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { site, whatsappUrl } from "@/data/site";
import { pageMeta } from "@/lib/seo";

const card = "flex gap-4 rounded-3xl bg-card p-6 shadow-soft";
const icon = "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary text-primary";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta({ title: "Contact Holiday Ventures | UK Travel Experts", description: "Contact Holiday Ventures in Hayes for tailor-made holidays. Call 0203 627 9555, email or send an enquiry online.", path: "/contact" }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Contact us", path: "/contact" }]} eyebrow="Contact us" title="Contact Holiday Ventures" intro="Speak to a UK-based travel consultant about your next holiday. Send an enquiry, call our Hayes office or message us on WhatsApp." />
      <section className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_420px]">
        <div>
          <h2 className="text-3xl text-primary">Send us an enquiry</h2>
          <p className="mt-2 text-muted-foreground">Tell us where you would like to go and we will come back with tailored options.</p>
          <div className="mt-8"><EnquiryForm source="contact-page" /></div>
        </div>
        <aside className="space-y-5" aria-label="Contact details">
          <div className={card}><span className={icon}><Mail className="h-5 w-5" /></span><div><h3 className="font-display text-xl text-primary">Email</h3><a href={`mailto:${site.email}`} className="mt-1 block text-sm text-accent hover:underline">{site.email}</a></div></div>
          <div className={card}><span className={icon}><Phone className="h-5 w-5" /></span><div><h3 className="font-display text-xl text-primary">Phone</h3><a href={`tel:${site.phoneIntl}`} className="mt-1 block text-sm text-muted-foreground">{site.phone}</a><a href={`tel:${site.phoneIntl}`} className="mt-3 inline-flex rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">Call Now</a></div></div>
          <div className={card}><span className={icon}><WhatsAppIcon className="h-5 w-5" /></span><div><h3 className="font-display text-xl text-primary">WhatsApp</h3><p className="mt-1 text-sm text-muted-foreground">Message us for quick holiday questions.</p><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-3 inline-flex rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-whatsapp-foreground">Chat on WhatsApp</a></div></div>
          <div className={card}><span className={icon}><MapPin className="h-5 w-5" /></span><div><h3 className="font-display text-xl text-primary">Office</h3><p className="mt-1 text-sm text-muted-foreground">Office 2, 58 Coldharbour Lane, Hayes, England, UB3 3ES</p></div></div>
          <div className={card}><span className={icon}><Clock className="h-5 w-5" /></span><div><h3 className="font-display text-xl text-primary">Opening hours</h3><dl className="mt-2 space-y-1 text-sm text-muted-foreground"><div className="flex justify-between gap-4"><dt>Mon–Fri</dt><dd>9:30am–6:00pm</dd></div><div className="flex justify-between gap-4"><dt>Saturday</dt><dd>10:00am–4:00pm</dd></div><div className="flex justify-between gap-4"><dt>Sunday</dt><dd>Closed</dd></div></dl></div></div>
        </aside>
      </section>
      <section className="container-x pb-20" aria-label="Holiday Ventures office map">
        <div className="overflow-hidden rounded-3xl shadow-soft">
          <iframe title="Map showing Holiday Ventures at 58 Coldharbour Lane, Hayes UB3 3ES" src="https://www.google.com/maps?q=58%20Coldharbour%20Lane%2C%20Hayes%20UB3%203ES&output=embed" className="h-96 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </section>
    </>
  );
}
