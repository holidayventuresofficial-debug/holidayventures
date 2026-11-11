import images from "./images.json";

export interface HolidayPackage {
  slug: string;
  title: string;
  location: string;
  destination: string; // destination slug
  types: string[]; // holiday type slugs
  nights: number;
  price: number;
  priceBasis: "pp" | "per couple" | "per family";
  highlights: string[];
  inclusions: string[];
  summary: string;
  hotel: string;
}

export const packages: HolidayPackage[] = [
  { slug: "nashville-memphis-new-orleans", title: "Nashville, Memphis & New Orleans", location: "USA · 3 music cities", destination: "usa", types: ["multi-centre","adventure","couple"], nights: 9, price: 1599, priceBasis: "pp", highlights: ["3 music cities","Country, blues and jazz"], inclusions: ["Return flights","Transfers","Hotels in each city [TBC]"], summary: "Follow American music from Nashville's honky-tonks to Memphis blues and New Orleans jazz over nine nights.", hotel: "[Hotel names TBC]" },
  { slug: "prague-budapest-krakow", title: "Prague, Budapest & Krakow", location: "Europe · 3 cities", destination: "europe", types: ["multi-centre","cheap-holidays","couple"], nights: 6, price: 599, priceBasis: "pp", highlights: ["3 Central European capitals","Two nights in each"], inclusions: ["Flights","Transfers","City-centre hotels [TBC]"], summary: "Three of Central Europe's most atmospheric cities in six nights, with the travel between them arranged.", hotel: "[Hotel names TBC]" },
  { slug: "montenegro-croatia", title: "Montenegro & Croatia", location: "Europe · 2 countries", destination: "europe", types: ["twin-centre","summer-sun","beach"], nights: 10, price: 999, priceBasis: "pp", highlights: ["Adriatic coastline","2 countries"], inclusions: ["Flights","Transfers","Hotels [TBC]"], summary: "Ten nights on the Adriatic, pairing the Bay of Kotor with Croatia's walled coastal towns.", hotel: "[Hotel names TBC]" },
  { slug: "maldives-long-stay-couple", title: "Maldives Long-Stay Couple Deal", location: "Maldives", destination: "maldives", types: ["all-inclusive","couple","honeymoon","overwater-villa","island"], nights: 14, price: 5699, priceBasis: "per couple", highlights: ["14 nights","Premium all-inclusive"], inclusions: ["Premium all-inclusive board","Resort [TBC]","Transfers [TBC]"], summary: "A fortnight in the Maldives on a premium all-inclusive basis, priced for two.", hotel: "[Resort name TBC]" },
  { slug: "siyam-world-maldives-summer-2027", title: "Siyam World Maldives, Summer 2027", location: "Maldives · Siyam World", destination: "maldives", types: ["family","all-inclusive","summer-sun","school-holidays"], nights: 7, price: 6699, priceBasis: "per family", highlights: ["7 nights","Family holiday"], inclusions: ["Stay at Siyam World","Board basis [TBC]","Transfers [TBC]"], summary: "A week at Siyam World for the whole family during summer 2027.", hotel: "Siyam World Maldives" },
  { slug: "best-of-the-west-usa-road-trip", title: "Best of the West USA Road Trip", location: "USA · 8 stops", destination: "usa", types: ["multi-centre","adventure","family"], nights: 10, price: 1599, priceBasis: "pp", highlights: ["8 stops","Western US landscapes"], inclusions: ["Flights","Transfers","Car hire [TBC]","Hotels [TBC]"], summary: "Ten nights and eight stops across the American West, from desert canyons to the Pacific coast.", hotel: "[Hotels TBC]" },
  { slug: "koh-samui-beachfront", title: "Koh Samui Beachfront", location: "Thailand · Koh Samui", destination: "thailand", types: ["beach","island","winter-sun"], nights: 14, price: 1099, priceBasis: "pp", highlights: ["14 nights","Beachfront hotel"], inclusions: ["Flights","Breakfast daily","Transfers"], summary: "Two weeks beside the sea on Koh Samui, with breakfast each morning and transfers sorted.", hotel: "[Hotel name TBC]" },
  { slug: "luxury-thailand-bangkok-koh-yao-noi-khao-lak", title: "Luxury Thailand: Bangkok, Koh Yao Noi & Khao Lak", location: "Thailand · 3 stops", destination: "thailand", types: ["multi-centre","honeymoon","island-hopping","couple"], nights: 12, price: 1399, priceBasis: "pp", highlights: ["Luxury hotels","Internal flights & ferries"], inclusions: ["Flights","Luxury hotels","Internal flights","Ferries","Transfers"], summary: "Twelve nights moving from Bangkok's energy to the calm of Koh Yao Noi and the long beaches of Khao Lak.", hotel: "[Luxury hotels TBC]" },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);
type Img = { url: string; title: string };
export const packageImages = (slug: string): Img[] => (images as Record<string, Img[]>)[`pkg:${slug}`] ?? [];
export const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
export const priceLabel = (p: HolidayPackage) => `From ${gbp(p.price)} ${p.priceBasis}`;
