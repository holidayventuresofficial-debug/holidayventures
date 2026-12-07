import { createFileRoute } from "@tanstack/react-router";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/Page";
import { site, whatsappUrl } from "@/data/site";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta({ title: "Contact Holiday Ventures | Hayes, UK", description: "Call 0203 627 9555, email info@holidayventures.co.uk or visit our Hayes office by appointment. View opening hours and prepare a holiday enquiry.", path: "/contact" }),
  component: ContactPage,
});

function ContactPage() {
  const address = `${site.address.line1}, ${site.address.town}, ${site.address.region}, ${site.address.postcode}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Contact us", path: "/contact" }]} eyebrow="We're here to help" title="Talk to our travel team" intro="Call, email or tell us what kind of holiday you have in mind. We plan from our Hayes office and welcome visits by appointment." />
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="text-3xl text-primary">Contact details</h2>
          <div className="mt-6 space-y-5">
            <p className="flex gap-3 text-foreground"><Phone className="mt-1 h-5 w-5 shrink-0 text-accent" /><span><a href={`tel:${site.phoneIntl}`} className="font-semibold text-primary hover:text-accent">{site.phone}</a><span className="mt-1 block text-sm text-muted-foreground">Call our UK travel team</span></span></p>
            <p className="flex gap-3 text-foreground"><Mail className="mt-1 h-5 w-5 shrink-0 text-accent" /><span><a href={`mailto:${site.email}`} className="font-semibold text-primary hover:text-accent">{site.email}</a><span className="mt-1 block text-sm text-muted-foreground">Email us with your travel questions</span></span></p>
            <p className="flex gap-3 text-foreground"><WhatsAppIcon className="mt-1 h-5 w-5 shrink-0 text-accent" /><span><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:text-accent">Chat with us on WhatsApp</a><span className="mt-1 block text-sm text-muted-foreground">Open a direct chat with our travel team</span></span></p>
            <p className="flex gap-3 text-foreground"><MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" /><span><span className="font-semibold text-primary">{address}</span><span className="mt-1 block text-sm text-muted-foreground">Please arrange an office visit in advance.</span><a href={mapUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-accent underline">Open map and directions</a></span></p>
            <div className="flex gap-3"><Clock3 className="mt-1 h-5 w-5 shrink-0 text-accent" /><div><h3 className="font-semibold text-primary">Opening hours</h3><dl className="mt-2 space-y-1 text-sm text-muted-foreground"><div className="flex justify-between gap-6"><dt>Monday–Friday</dt><dd>9:30am–6:00pm</dd></div><div className="flex justify-between gap-6"><dt>Saturday</dt><dd>10:00am–4:00pm</dd></div><div className="flex justify-between gap-6"><dt>Sunday</dt><dd>Closed</dd></div></dl></div></div>
          </div>
          <div className="mt-8 overflow-hidden rounded-lg border"><iframe title="Map to Holiday Ventures in Hayes" src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[4/3] w-full border-0" /></div>
        </div>
        <div>
          <h2 className="text-3xl text-primary">Send a holiday enquiry</h2>
          <p className="mt-3 text-sm text-muted-foreground">Share your dates, destination and travel preferences. Your email app will open with a draft for you to review and send.</p>
          <div className="mt-6"><EnquiryForm /></div>
        </div>
      </section>
    </>
  );
}
