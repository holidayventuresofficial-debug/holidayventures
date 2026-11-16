import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import { PageHero, Section, CtaBand } from "@/components/site/Page";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/online-safety")({
  head: () => pageMeta({ title: "Online Safety Notice | Holiday Ventures", description: "Learn how to verify Holiday Ventures, avoid travel booking fraud, pay safely and recognise fake emails or social pages.", path: "/online-safety" }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Online safety notice", path: "/online-safety" }]} eyebrow="Stay safe" title="Online Safety Notice" intro="Practical guidance to help you book travel safely, recognise genuine Holiday Ventures communications and protect your personal information." />
      <div className="container-x py-16">
        <div className="flex gap-4 rounded-3xl border-2 border-glow bg-sand p-6 shadow-soft" role="alert">
          <AlertTriangle className="h-8 w-8 shrink-0 text-accent" />
          <div><h2 className="font-display text-2xl text-primary">Important warning</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Holiday Ventures will never ask you to pay into a personal bank account, share card details by email, or move a genuine booking conversation to an unofficial social media account. If anything feels unusual, call {site.phone} before paying.</p></div>
        </div>
        <Section title="Protect yourself from booking fraud" id="booking-fraud"><p>Travel fraud often uses urgent prices, copied photographs and messages that pressure you to pay quickly. Take time to check the company, the payment request and the contact details. A genuine consultant will never object to you verifying the booking before you pay.</p><ul><li>Be cautious of prices that are far lower than every comparable offer.</li><li>Do not rely only on a social media profile, glossy brochure or screenshot.</li><li>Check that flight, hotel and payment details match your written quote.</li><li>Keep copies of quotes, receipts, ATOL Certificates and booking confirmations.</li></ul></Section>
        <Section title="How to verify a genuine travel company" id="verify"><p>Before booking, check the company's ATOL status through the UK Civil Aviation Authority and ask for the ATOL Certificate that applies to a flight-inclusive package. You can also check IATA accreditation, registered company details, a working UK telephone number and a consistent trading address.</p><p>Holiday Ventures holds its own ATOL and IATA licences. If you want to verify our details, call {site.phone} or email {site.email} using the details on this website rather than links supplied in an unexpected message.</p></Section>
        <Section title="Safe payment practices" id="payments"><p>Pay through the secure payment method stated in your booking documents. Never pay by bank transfer to a personal account, send cash, use gift cards or share your full card details by email or messaging app. Card payments can offer additional consumer protection, and your payment receipt should match Holiday Ventures.</p></Section>
        <Section title="Phishing emails and fake pages" id="phishing"><p>Fraudsters may copy our branding or create similar-looking email addresses, WhatsApp profiles and social media pages. Check the sender address carefully, avoid opening unexpected attachments and do not enter payment details through a link you were not expecting. Our only official email address is {site.email}.</p></Section>
        <Section title="Official channels we use" id="official-channels"><ul><li>Email: {site.email}</li><li>Telephone: {site.phone}</li><li>Website: {site.domain}</li><li>Office: Office 2, 58 Coldharbour Lane, Hayes, England, UB3 3ES</li></ul><p>If you are contacted through any other address or number claiming to be Holiday Ventures, contact us through the official channels above before responding or paying.</p></Section>
        <Section title="Safety while travelling" id="travel-safety"><p>Keep passports, visas, insurance documents and booking confirmations secure, and store copies separately. Check the latest Foreign, Commonwealth & Development Office travel advice for your destination, follow local laws and health guidance, and make sure your travel insurance covers your party and planned activities.</p></Section>
        <Section title="What to do if you suspect fraud" id="suspect-fraud"><p>Stop communication and do not send further money. Contact Holiday Ventures through our official number, contact your bank or card provider immediately, and report the incident to Action Fraud on 0300 123 2040 or through its website. Keep messages, receipts and payment references as evidence.</p></Section>
        <Section title="Children and data safety online" id="children"><p>Children should not submit personal details, travel documents or payment information without a parent or guardian. We only ask for information needed to respond to an enquiry or arrange travel, and we encourage families to discuss safe sharing of photographs, location details and booking information online.</p></Section>
      </div>
      <CtaBand />
    </>
  );
}
