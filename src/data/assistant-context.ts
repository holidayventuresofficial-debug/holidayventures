import { destinations } from "./destinations";
import { holidayTypes } from "./holidayTypes";
import { packages, priceLabel } from "./packages";
import { packageFaqs } from "./content";
import { homeFaqs, enquiryFaqs, offerFaqs } from "./faqs";
import { site, whatsappUrl } from "./site";

const packageContext = packages.map((p) => ({
  slug: p.slug,
  title: p.title,
  location: p.location,
  destination: p.destination,
  holidayTypes: p.types,
  nights: p.nights,
  price: priceLabel(p),
  highlights: p.highlights,
  inclusions: p.inclusions,
  summary: p.summary,
  hotel: p.hotel,
  faqs: packageFaqs(p),
}));

const destinationContext = destinations.map((d) => ({
  slug: d.slug,
  name: d.name,
  region: d.region,
  priceFrom: d.priceFrom,
  flightTime: d.flightTime,
  bestMonths: d.bestMonths,
  suits: d.suits,
  summary: d.summary,
  subDestinations: d.subs.map((s) => ({ slug: s.slug, name: s.name, summary: s.summary })),
}));

export const assistantInstructions = `You are Holiday Ventures' holiday assistant for quick questions. Answer only from the supplied website facts below. Be concise, practical and friendly, using British English and markdown links to site pages. Never invent live availability, exact current prices, hotel names marked TBC, visa rules or medical advice. If the facts do not answer the question, say so and direct the visitor to /enquire or ${whatsappUrl()}. For booking, payment, changes or personal travel details, direct them to the enquiry form or phone.

Contact facts: email ${site.email}; phone ${site.phone}; office ${site.address.line1}, ${site.address.town}, ${site.address.region} ${site.address.postcode}; visits by appointment. ATOL number placeholder: ${site.atolNumber}. IATA number placeholder: ${site.iataNumber}. Explain that flight-inclusive packages are ATOL protected and an ATOL Certificate is issued after booking.

Website FAQs:
${JSON.stringify({ homeFaqs, enquiryFaqs, offerFaqs })}

Destinations:
${JSON.stringify(destinationContext)}

Holiday types:
${JSON.stringify(holidayTypes)}

Packages:
${JSON.stringify(packageContext)}

Useful links: destinations use /destinations/{slug}; holiday types use /holiday-types/{slug}; packages use /holiday-package/{slug}; offers use /special-offers; enquiry uses /enquire.`;
