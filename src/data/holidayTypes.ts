import images from "./images.json";

export interface HolidayType {
  slug: string;
  name: string;
  group: "Style" | "Occasion" | "Deals";
  summary: string;
  suits: string;
  bestMonths: string;
  /** Destination slugs that fit this type well (internal links). */
  destinations: string[];
}

const t = (slug: string, name: string, group: HolidayType["group"], summary: string, suits: string, bestMonths: string, destinations: string[]): HolidayType => ({ slug, name, group, summary, suits, bestMonths, destinations });

export const holidayTypes: HolidayType[] = [
  t("multi-centre","Multi Centre","Style","Three or more stops on one itinerary, with flights and transfers between them arranged for you.","Travellers who want variety without the logistics","Depends on route","thailand usa europe sri-lanka".split(" ")),
  t("twin-centre","Twin Centre","Style","Two contrasting stays in one trip, often a city or safari followed by a beach.","First-time long-haul travellers and honeymooners","Year-round","uae maldives thailand kenya".split(" ")),
  t("safari","Safari","Style","Guided game drives in Africa's national parks, from classic lodges to tented camps.","Wildlife lovers and families with older children","June to October (East Africa)","kenya tanzania south-africa uganda".split(" ")),
  t("cruise","Cruise","Style","Several destinations from one cabin, with meals and entertainment on board.","Relaxed sightseers and multi-generation groups","Varies by region","caribbean europe uae".split(" ")),
  t("beach","Beach","Style","Time on the sand, with the hotel, board basis and room type chosen around you.","Anyone who wants to unwind","Varies by destination","maldives thailand caribbean mauritius".split(" ")),
  t("adult-only","Adult Only","Style","Resorts that welcome guests aged 16 or 18 and over, for a quieter atmosphere.","Couples and friends","Year-round","maldives caribbean mexico saint-lucia".split(" ")),
  t("cheap-holidays","Cheap Holidays","Deals","Good-value trips where we look for the best mix of flight times, hotels and board basis for your budget.","Budget-conscious travellers","Shoulder seasons offer the best value","turkey europe morocco cape-verde".split(" ")),
  t("couple","Couple","Style","Trips designed for two, from city breaks to secluded villas.","Couples of every age","Year-round","maldives bali saint-lucia seychelles".split(" ").map(x=>x==="bali"?"indonesia":x)),
  t("all-inclusive","All-Inclusive","Style","Meals, drinks and often activities included, so you know the cost before you go.","Families and anyone wanting a fixed budget","Varies by destination","maldives mexico dominican-republic turkey".split(" ")),
  t("honeymoon","Honeymoon","Occasion","Romantic stays with the details handled, from room choice to private dinners.","Newlyweds and anniversary couples","Year-round","maldives bora-bora seychelles saint-lucia".split(" ")),
  t("family","Family","Style","Hotels with family rooms, kids' clubs and sensible flight times.","Parents with children of any age","School holidays","usa uae turkey mauritius".split(" ")),
  t("island-hopping","Island Hopping","Style","Several islands linked by ferry, speedboat or short flights.","Explorers and beach lovers","Dry season of each region","thailand seychelles caribbean".split(" ")),
  t("island","Island","Style","A single-island stay, from busy resort islands to remote hideaways.","Beach lovers","Varies by destination","maldives mauritius malta saint-lucia".split(" ")),
  t("overwater-villa","Overwater Villa","Style","Villas built on stilts above the lagoon, often with direct sea access.","Honeymooners and special occasions","Dry season","maldives bora-bora".split(" ")),
  t("winter-sun","Winter Sun","Occasion","Warm escapes between November and March.","Anyone escaping the UK winter","November to March","uae cape-verde caribbean thailand".split(" ")),
  t("beach-villa","Beach Villa","Style","Private villas steps from the sand, many with their own pool.","Couples and families wanting space","Year-round","maldives indonesia mauritius".split(" ")),
  t("last-minute","Last Minute","Deals","Departures within the next few weeks, subject to availability.","Flexible travellers","Year-round","turkey uae europe".split(" ")),
  t("summer-sun","Summer Sun","Occasion","Sunshine during the UK summer, from the Mediterranean to Bali.","Families and couples","June to September","turkey malta indonesia europe".split(" ")),
  t("adventure","Adventure","Style","Active trips: trekking, wildlife, road trips and outdoor experiences.","Active travellers","Varies by activity","costa-rica iceland canada uganda".split(" ")),
  t("black-friday-deals","Black Friday Deals","Deals","Seasonal offers released around Black Friday; details are published when available.","Early planners","Late November","maldives thailand usa".split(" ")),
  t("cyber-monday-deals","Cyber Monday Deals","Deals","Offers released around Cyber Monday; details are published when available.","Early planners","Early December","maldives uae caribbean".split(" ")),
  t("christmas","Christmas","Occasion","Festive breaks in the sun or the snow over the Christmas period.","Families and couples","December","uae maldives caribbean iceland".split(" ")),
  t("easter","Easter","Occasion","Holidays timed around the Easter school break.","Families","March to April","uae turkey morocco".split(" ")),
  t("december","December","Occasion","Ideas for December travel, when many long-haul destinations enter their dry season.","Winter sun seekers","December","maldives thailand caribbean".split(" ")),
  t("new-year","New Year","Occasion","See in the New Year somewhere memorable.","Couples and groups","Late December to early January","uae thailand australia".split(" ")),
  t("october","October","Occasion","Ideas for October, including half-term trips.","Families and couples","October","uae turkey caribbean".split(" ")),
  t("february-half-term","February Half Term","Occasion","Short-haul and long-haul options for the February break.","Families","February","uae cape-verde thailand".split(" ")),
  t("may-half-term","May Half Term","Occasion","Late-spring trips during the May school break.","Families","Late May","turkey malta usa".split(" ")),
  t("school-holidays","School Holidays","Occasion","Holidays planned around UK school terms.","Families","School breaks","usa turkey mauritius".split(" ")),
];

export const needsSlugs = ["beach", "summer-sun", "winter-sun", "honeymoon", "family", "christmas"];
export const getType = (slug: string) => holidayTypes.find((h) => h.slug === slug);
type Img = { url: string; title: string };
export const typeImages = (slug: string): Img[] => (images as Record<string, Img[]>)[`type:${slug}`] ?? [];
