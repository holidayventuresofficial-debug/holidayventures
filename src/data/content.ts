// Content builders: turn data-layer facts into answer-first page copy and FAQs.
import type { Destination, SubDestination } from "./destinations";
import type { HolidayType } from "./holidayTypes";
import type { HolidayPackage } from "./packages";
import { gbp } from "./packages";
import type { FaqItem } from "@/components/site/Faq";

const price = (d: Destination) => (d.priceFrom ? `from ${gbp(d.priceFrom)} per person` : "priced individually on enquiry");

export function destinationIntro(d: Destination) {
  return `${d.name} holidays from the UK are best between ${d.bestMonths}, with flights taking ${d.flightTime}. ${d.summary} Our ${d.name} trips are ${price(d)} and every itinerary is tailored to your dates and budget.`;
}

export function destinationFaqs(d: Destination): FaqItem[] {
  return [
    { q: `When is the best time to visit ${d.name}?`, a: `${d.bestMonths} is generally the best period. We can advise on shoulder months that balance weather and price for your dates.` },
    { q: `How long is the flight to ${d.name} from the UK?`, a: `Expect ${d.flightTime}, depending on your departure airport and airline. We'll show the options with each quote.` },
    { q: `Who are ${d.name} holidays best for?`, a: `${d.suits}. Tell us who's travelling and we'll suggest areas and hotels to match.` },
    { q: `Are ${d.name} holidays ATOL protected?`, a: "Yes. Flight-inclusive packages booked with Holiday Ventures are protected under our own ATOL licence, and you receive an ATOL Certificate on booking." },
  ];
}

export function subIntro(d: Destination, s: SubDestination) {
  return `${s.name} is one of the most popular places to stay on a ${d.name} holiday. ${s.summary} The best time to visit ${d.name} is usually ${d.bestMonths}, and ${s.name} works well on its own or as part of a twin or multi-centre trip.`;
}

export function typeIntro(t: HolidayType) {
  return `${t.name} holidays from the UK: ${t.summary} They suit ${t.suits.toLowerCase()}, and the best time to go is ${t.bestMonths.toLowerCase()}. Every ${t.name.toLowerCase()} trip we arrange is ATOL protected when it includes flights.`;
}

export function typeFaqs(t: HolidayType): FaqItem[] {
  return [
    { q: `What is a ${t.name.toLowerCase()} holiday?`, a: t.summary },
    { q: `Who are ${t.name.toLowerCase()} holidays suited to?`, a: `${t.suits}. We'll tailor hotels, flight times and board basis to your group.` },
    { q: `When should I book a ${t.name.toLowerCase()} holiday?`, a: `For travel in peak periods we suggest booking six to nine months ahead. Best travel window: ${t.bestMonths.toLowerCase()}.` },
    { q: "How do I get a price?", a: "Send an enquiry or call 0203 627 9555. A consultant will reply with options and a clear quote, usually within one working day." },
  ];
}

export function packageFaqs(p: HolidayPackage): FaqItem[] {
  return [
    { q: `What is included in the ${p.title} package?`, a: `${p.inclusions.join(", ")}. Exact hotels and flight times are confirmed with your quote.` },
    { q: `How much does ${p.title} cost?`, a: `From ${gbp(p.price)} ${p.priceBasis} for ${p.nights} nights. The final price depends on your dates, departure airport and room choice.` },
    { q: "Can I change the number of nights or hotels?", a: "Yes. We can add or remove nights, change hotels or room types, and requote before you book." },
    { q: "Is this package ATOL protected?", a: "Yes, flight-inclusive bookings are protected under our ATOL licence. You'll receive an ATOL Certificate after booking." },
  ];
}
