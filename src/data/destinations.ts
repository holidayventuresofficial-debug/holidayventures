// Typed destination data layer. Shape mirrors what a headless WordPress endpoint could return later.
import images from "./images.json";

export type Region = "Indian Ocean" | "Asia" | "Americas" | "Caribbean" | "Middle East" | "Africa" | "Europe" | "Oceania";

export interface SubDestination {
  slug: string;
  name: string;
  summary: string;
}

export interface Destination {
  slug: string;
  name: string;
  region: Region;
  lat: number;
  lng: number;
  /** Lowest published package price per person in GBP, or null when priced on enquiry. */
  priceFrom: number | null;
  flightTime: string;
  bestMonths: string;
  suits: string;
  summary: string;
  subs: SubDestination[];
}

const s = (slug: string, name: string, summary: string): SubDestination => ({ slug, name, summary });

export const destinations: Destination[] = [
  { slug: "maldives", name: "Maldives", region: "Indian Ocean", lat: 3.2, lng: 73.2, priceFrom: 2850, flightTime: "around 10–11 hours via a Gulf hub", bestMonths: "November to April", suits: "Couples, honeymooners and families wanting resort time", summary: "Private-island resorts, overwater villas and calm lagoons, reached by seaplane or speedboat from Malé.", subs: [] },
  { slug: "thailand", name: "Thailand", region: "Asia", lat: 13.7, lng: 100.5, priceFrom: 1099, flightTime: "around 11–12 hours direct to Bangkok", bestMonths: "November to March (west coast); January to August (Koh Samui)", suits: "First-timers, families, couples and multi-centre travellers", summary: "Temple-filled cities, limestone islands and jungle lakes, easy to combine on one trip.", subs: [
    s("phuket","Phuket","Thailand's largest island, with lively west-coast beaches and quieter bays to the north."),
    s("bangkok","Bangkok","Rooftop bars, river temples and street food: a natural first stop on a twin or multi-centre trip."),
    s("krabi","Krabi","Limestone cliffs, Railay's beaches and easy boat trips to the Andaman islands."),
    s("pattaya","Pattaya","A busy beach resort under two hours from Bangkok, good for a short coastal add-on."),
    s("phi-phi-island","Phi Phi Island","Car-free islands with clear water, best enjoyed for a night or two rather than a long stay."),
    s("khao-sok","Khao Sok","Rainforest national park with floating raft houses on Cheow Lan Lake."),
    s("koh-samui","Koh Samui","Gulf of Thailand island with palm-fringed beaches and a different weather pattern to Phuket."),
    s("khao-lak","Khao Lak","Long, quiet beaches north of Phuket and the gateway to the Similan Islands."),
    s("koh-yao-noi","Koh Yao Noi","A slow-paced island in Phang Nga Bay with rice fields and boutique hideaways."),
    s("koh-lipe","Koh Lipe","Small southern island near the Malaysian border, known for snorkelling straight off the beach."),
  ]},
  { slug: "usa", name: "USA", region: "Americas", lat: 39.8, lng: -98.6, priceFrom: 1599, flightTime: "around 8 hours to New York, 11 hours to the West Coast", bestMonths: "April to June and September to October", suits: "Road-trippers, city breakers, families and music lovers", summary: "Big cities, national parks and open highways, from New York's skyline to Nevada's desert.", subs: [
    s("miami","Miami","Art Deco South Beach, Cuban food in Little Havana and easy links to the Florida Keys."),
    s("los-angeles","Los Angeles","Beaches, studios and canyon hikes; the usual start of a West Coast road trip."),
    s("las-vegas","Las Vegas","Shows and resorts on the Strip, with the Grand Canyon and Hoover Dam within reach."),
    s("san-francisco","San Francisco","Cable cars, the Golden Gate and gateway to Napa and Yosemite."),
    s("new-york","New York","Museums, Broadway and neighbourhoods best explored on foot over four or five nights."),
    s("florida","Florida","Theme parks, Gulf Coast beaches and the Everglades in one sunny state."),
    s("orlando","Orlando","The theme park capital, ideal for family holidays with a beach extension."),
  ]},
  { slug: "indonesia", name: "Indonesia", region: "Asia", lat: -8.4, lng: 115.2, priceFrom: null, flightTime: "around 16–18 hours with one stop", bestMonths: "May to September", suits: "Honeymooners, wellness seekers and culture lovers", summary: "Volcanoes, rice terraces and Hindu temples, with Bali as the classic base.", subs: [
    s("bali","Bali","Beach areas such as Seminyak and Nusa Dua, plus clifftop villas on the Bukit peninsula."),
    s("ubud","Ubud","Bali's cultural heart, surrounded by jungle, rice terraces and yoga retreats."),
  ]},
  { slug: "uae", name: "UAE", region: "Middle East", lat: 24.5, lng: 54.4, priceFrom: null, flightTime: "around 7 hours direct", bestMonths: "November to March", suits: "Winter sun seekers, families and stopover travellers", summary: "Reliable winter sunshine, beach resorts and desert experiences only seven hours from the UK.", subs: [
    s("dubai","Dubai","Skyscrapers, beach resorts and malls, plus easy desert safaris."),
    s("abu-dhabi","Abu Dhabi","Calmer than Dubai, with the Grand Mosque, Louvre Abu Dhabi and Yas Island parks."),
    s("ras-al-khaimah","Ras Al Khaimah","Quieter beaches and mountain adventures about an hour north of Dubai."),
  ]},
  { slug: "caribbean", name: "Caribbean", region: "Caribbean", lat: 15.5, lng: -66, priceFrom: null, flightTime: "around 8–9 hours direct", bestMonths: "December to April", suits: "Couples, honeymooners and all-inclusive fans", summary: "Island-hopping across warm seas, rum shacks and white-sand beaches.", subs: [
    s("barbados","Barbados","West-coast calm seas, east-coast surf and a strong British connection."),
    s("grenada","Grenada","The Spice Isle, with rainforest waterfalls and Grand Anse beach."),
    s("antigua","Antigua","Said to have a beach for every day of the year, plus historic Nelson's Dockyard."),
    s("bahamas","Bahamas","Hundreds of islands and cays with famously clear, shallow water."),
  ]},
  { slug: "singapore", name: "Singapore", region: "Asia", lat: 1.35, lng: 103.8, priceFrom: null, flightTime: "around 13 hours direct", bestMonths: "February to April", suits: "Stopovers, food lovers and families", summary: "A green, efficient city-state that pairs well with Bali, Thailand or Australia.", subs: [] },
  { slug: "mexico", name: "Mexico", region: "Americas", lat: 21.2, lng: -86.8, priceFrom: null, flightTime: "around 10–11 hours direct to Cancun", bestMonths: "December to April", suits: "All-inclusive fans, families and history lovers", summary: "Caribbean-coast resorts, Mayan ruins and cenotes on the Yucatán Peninsula.", subs: [s("cancun","Cancun","The hotel zone strip, close to Tulum, Chichén Itzá and Isla Mujeres.")] },
  { slug: "sri-lanka", name: "Sri Lanka", region: "Asia", lat: 7.9, lng: 80.8, priceFrom: null, flightTime: "around 11–13 hours", bestMonths: "December to April (west and south coasts)", suits: "Culture lovers, wildlife fans and multi-centre travellers", summary: "Tea country, ancient cities, leopard safaris and palm-lined beaches in a compact island.", subs: [] },
  { slug: "mauritius", name: "Mauritius", region: "Indian Ocean", lat: -20.3, lng: 57.6, priceFrom: null, flightTime: "around 12 hours direct", bestMonths: "May to December", suits: "Honeymooners, couples and families", summary: "Lagoon-fringed resorts, volcanic peaks and Creole food in the Indian Ocean.", subs: [] },
  { slug: "dominican-republic", name: "Dominican Republic", region: "Caribbean", lat: 18.6, lng: -68.4, priceFrom: null, flightTime: "around 9 hours direct", bestMonths: "December to April", suits: "All-inclusive and family holidays", summary: "Long beaches and great-value all-inclusive resorts.", subs: [s("punta-cana","Punta Cana","The island's eastern tip, lined with large beachfront resorts.")] },
  { slug: "morocco", name: "Morocco", region: "Africa", lat: 31.6, lng: -8, priceFrom: null, flightTime: "around 3.5 hours", bestMonths: "March to May and September to November", suits: "Short breaks, culture seekers and winter sun", summary: "Marrakech souks, Atlas mountain villages and Sahara camps, a short hop from the UK.", subs: [] },
  { slug: "turkey", name: "Turkey", region: "Europe", lat: 36.9, lng: 30.7, priceFrom: null, flightTime: "around 4 hours", bestMonths: "May to October", suits: "Families, summer sun and value seekers", summary: "Turquoise-coast resorts, ancient ruins and Istanbul's bazaars.", subs: [] },
  { slug: "india", name: "India", region: "Asia", lat: 26.9, lng: 75.8, priceFrom: null, flightTime: "around 9 hours direct to Delhi", bestMonths: "October to March", suits: "Culture lovers and tour travellers", summary: "Rajasthan's palaces, Kerala's backwaters and Goa's beaches.", subs: [] },
  { slug: "hong-kong", name: "Hong Kong", region: "Asia", lat: 22.3, lng: 114.2, priceFrom: null, flightTime: "around 12–13 hours direct", bestMonths: "October to December", suits: "City breakers and stopovers", summary: "Harbour views, dim sum and hiking trails minutes from the skyscrapers.", subs: [] },
  { slug: "costa-rica", name: "Costa Rica", region: "Americas", lat: 10, lng: -84, priceFrom: null, flightTime: "around 11–13 hours", bestMonths: "December to April", suits: "Adventure and wildlife lovers", summary: "Cloud forests, volcanoes and two coastlines rich in wildlife.", subs: [] },
  { slug: "kenya", name: "Kenya", region: "Africa", lat: -1.4, lng: 35.1, priceFrom: null, flightTime: "around 8.5 hours direct to Nairobi", bestMonths: "July to October", suits: "First-time safari goers and families", summary: "Classic Masai Mara safaris, often paired with a Diani beach stay.", subs: [] },
  { slug: "uganda", name: "Uganda", region: "Africa", lat: -1, lng: 29.7, priceFrom: null, flightTime: "around 10–12 hours with one stop", bestMonths: "June to August and December to February", suits: "Wildlife enthusiasts and adventurers", summary: "Gorilla trekking in Bwindi and chimpanzees in Kibale Forest.", subs: [] },
  { slug: "south-africa", name: "South Africa", region: "Africa", lat: -33.9, lng: 18.4, priceFrom: null, flightTime: "around 11–12 hours direct", bestMonths: "October to April (Cape); May to September (safari)", suits: "Road-trippers, food and wine lovers, safari fans", summary: "Cape Town, the Winelands, the Garden Route and Big Five reserves.", subs: [] },
  { slug: "canada", name: "Canada", region: "Americas", lat: 51.2, lng: -115.6, priceFrom: null, flightTime: "around 7–9 hours", bestMonths: "June to September", suits: "Road-trippers, rail travellers and nature lovers", summary: "Rocky Mountain lakes, wildlife and cosmopolitan cities.", subs: [] },
  { slug: "iceland", name: "Iceland", region: "Europe", lat: 64.1, lng: -21.9, priceFrom: null, flightTime: "around 3 hours", bestMonths: "June to August (midnight sun); October to March (Northern Lights)", suits: "Short breaks, photographers and adventurers", summary: "Waterfalls, geothermal lagoons and Northern Lights, three hours from London.", subs: [] },
  { slug: "saint-lucia", name: "Saint Lucia", region: "Caribbean", lat: 13.9, lng: -61, priceFrom: null, flightTime: "around 9 hours direct", bestMonths: "December to May", suits: "Honeymooners and couples", summary: "The twin Piton peaks, rainforest and romantic hillside resorts.", subs: [] },
  { slug: "malta", name: "Malta", region: "Europe", lat: 35.9, lng: 14.5, priceFrom: null, flightTime: "around 3 hours", bestMonths: "April to June and September to October", suits: "Short breaks, history lovers and families", summary: "Honey-coloured fortress cities, clear swimming coves and English widely spoken.", subs: [] },
  { slug: "cape-verde", name: "Cape Verde", region: "Africa", lat: 16.7, lng: -22.9, priceFrom: null, flightTime: "around 6 hours", bestMonths: "Year-round; November to June is driest", suits: "Winter sun and all-inclusive fans", summary: "Year-round warmth on Sal and Boa Vista, with no major time difference.", subs: [] },
  { slug: "cuba", name: "Cuba", region: "Caribbean", lat: 23.1, lng: -82.4, priceFrom: null, flightTime: "around 10 hours", bestMonths: "November to April", suits: "Culture lovers and twin-centre travellers", summary: "Havana's music and classic cars, plus Varadero's beaches.", subs: [] },
  { slug: "bora-bora", name: "Bora Bora", region: "Oceania", lat: -16.5, lng: -151.7, priceFrom: null, flightTime: "around 22+ hours via the USA", bestMonths: "May to October", suits: "Once-in-a-lifetime honeymoons", summary: "Overwater bungalows beneath Mount Otemanu in French Polynesia.", subs: [] },
  { slug: "malaysia", name: "Malaysia", region: "Asia", lat: 3.1, lng: 101.7, priceFrom: null, flightTime: "around 13 hours direct to Kuala Lumpur", bestMonths: "December to April (west coast)", suits: "Multi-centre travellers and families", summary: "Kuala Lumpur, Langkawi's beaches and Borneo's rainforest.", subs: [] },
  { slug: "australia", name: "Australia", region: "Oceania", lat: -33.9, lng: 151.2, priceFrom: null, flightTime: "around 22 hours with one stop", bestMonths: "September to April", suits: "Long-haul adventurers and families visiting friends", summary: "Sydney's harbour, the Great Barrier Reef and the Red Centre.", subs: [] },
  { slug: "cambodia", name: "Cambodia", region: "Asia", lat: 13.4, lng: 103.9, priceFrom: null, flightTime: "around 14–16 hours with one stop", bestMonths: "November to March", suits: "Culture lovers and multi-centre travellers", summary: "The temples of Angkor and a gentle riverside capital.", subs: [] },
  { slug: "vietnam", name: "Vietnam", region: "Asia", lat: 16, lng: 108.2, priceFrom: null, flightTime: "around 13–15 hours", bestMonths: "February to April", suits: "Food lovers and tour travellers", summary: "Ha Long Bay, Hoi An's lantern-lit streets and the Mekong Delta.", subs: [] },
  { slug: "japan", name: "Japan", region: "Asia", lat: 35.7, lng: 139.7, priceFrom: null, flightTime: "around 14 hours direct", bestMonths: "March to May and October to November", suits: "Culture lovers and food travellers", summary: "Tokyo, Kyoto's temples and bullet trains between them.", subs: [] },
  { slug: "zanzibar", name: "Zanzibar", region: "Africa", lat: -6.2, lng: 39.2, priceFrom: null, flightTime: "around 11–13 hours with one stop", bestMonths: "June to October and December to February", suits: "Safari-and-beach combinations", summary: "Stone Town's alleys and white-sand beaches, ideal after a Tanzanian safari.", subs: [] },
  { slug: "europe", name: "Europe", region: "Europe", lat: 47.5, lng: 19, priceFrom: 599, flightTime: "around 2–3 hours", bestMonths: "April to October", suits: "City breakers and multi-centre travellers", summary: "Multi-city trips through Central Europe and the Balkan coast.", subs: [] },
  { slug: "seychelles", name: "Seychelles", region: "Indian Ocean", lat: -4.6, lng: 55.5, priceFrom: null, flightTime: "around 12 hours with one stop", bestMonths: "April to May and October to November", suits: "Honeymooners and island hoppers", summary: "Granite boulder beaches and island-hopping between Mahé, Praslin and La Digue.", subs: [] },
  { slug: "china", name: "China", region: "Asia", lat: 39.9, lng: 116.4, priceFrom: null, flightTime: "around 10–11 hours direct to Beijing", bestMonths: "April to May and September to October", suits: "Tour travellers and history lovers", summary: "The Great Wall, the Terracotta Army and Shanghai's skyline.", subs: [] },
  { slug: "tanzania", name: "Tanzania", region: "Africa", lat: -2.3, lng: 34.8, priceFrom: null, flightTime: "around 11–13 hours with one stop", bestMonths: "June to October", suits: "Safari lovers", summary: "The Serengeti, Ngorongoro Crater and Kilimanjaro.", subs: [] },
];

export const popularSlugs = ["maldives", "thailand", "usa", "indonesia", "uae", "caribbean"];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);

type Img = { url: string; title: string };
const imgs = images as Record<string, Img[]>;
export const destImages = (slug: string): Img[] => imgs[`dest:${slug}`] ?? [];
export const subImages = (dest: string, sub: string): Img[] => imgs[`sub:${dest}/${sub}`] ?? [];
