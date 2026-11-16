import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Page";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  head: () => pageMeta({ title: "Website Disclaimer | Holiday Ventures", description: "Important information about Holiday Ventures website content, prices, images, supplier services, external links and travel advice.", path: "/disclaimer" }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Disclaimer", path: "/disclaimer" }]} eyebrow="Website information" title="Disclaimer" intro="This disclaimer explains the limits of the information provided on the Holiday Ventures website. Last updated: November 2026." />
      <div className="container-x py-16">
        <Section title="General information"><p>The content on this website is provided for general information and inspiration. It does not constitute a booking, quotation, travel document or confirmation of availability. A binding booking is created only when we confirm your arrangements in writing and receive the required payment.</p></Section>
        <Section title="Accuracy of content"><p>We work to keep destination, package, visa, health and travel information accurate and current, but details can change without notice. You should check important requirements with official sources and confirm the details shown in your written quotation before booking.</p></Section>
        <Section title="Prices and availability"><p>Prices shown on this website are guide prices unless clearly confirmed in a written quotation. Availability, flight schedules, hotel rooms, taxes and exchange rates can change. The price and inclusions confirmed to you in writing take precedence over general website information.</p></Section>
        <Section title="Images and descriptions"><p>Photographs and destination descriptions are provided for illustration. Room views, hotel facilities, beach conditions, local attractions and seasonal features may differ from the images shown. Supplier photographs and free-licence destination images may not depict the exact property or service booked.</p></Section>
        <Section title="Third-party suppliers and links"><p>Airlines, hotels, transfer companies, attractions and other suppliers are responsible for providing their own services. We select suppliers carefully and help manage your booking, but we do not control their day-to-day operations. External links are provided for convenience and we are not responsible for third-party websites.</p></Section>
        <Section title="Travel advice"><p>Travel requirements can change quickly. Before booking and departure, check the latest Foreign, Commonwealth & Development Office travel advice, destination entry rules, passport validity requirements and travel health guidance. You are responsible for ensuring that everyone in your party meets those requirements.</p></Section>
        <Section title="No professional advice"><p>Website content is not medical, legal, immigration, tax or insurance advice. You should consult an appropriately qualified professional for advice about your personal circumstances.</p></Section>
        <Section title="Limitation of liability"><p>We do not accept liability for loss arising from reliance on general website information, temporary website unavailability, technical errors or third-party content, except where liability cannot be excluded by law. Your booking remains subject to our Terms & Conditions and applicable travel regulations.</p></Section>
        <Section title="External links"><p>Links to official travel advice, suppliers, maps, social media or other websites do not mean we endorse every statement or service on those sites. You access external websites at your own risk.</p></Section>
        <Section title="Testimonials"><p>Testimonials and reviews reflect individual customer experiences and may not represent every trip. Where sample or placeholder review content is used during website development, it will be clearly identified until replaced with genuine customer feedback.</p></Section>
        <Section title="Changes to the site"><p>We may update, suspend or withdraw website content, offers and features at any time. We may also update this disclaimer; the latest version will be published on this page.</p></Section>
        <Section title="Governing law"><p>This disclaimer is governed by the law of England and Wales, and the courts of England and Wales have jurisdiction over disputes relating to it.</p></Section>
        <Section title="Contact"><p>Questions about this disclaimer can be sent to {site.email} or Holiday Ventures, Office 2, 58 Coldharbour Lane, Hayes, England, UB3 3ES.</p></Section>
      </div>
    </>
  );
}
