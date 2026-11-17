export type BlogCategory = "Beach & Islands" | "Honeymoon" | "Family" | "City & Culture" | "Adventure";
export interface BlogSection { heading: string; paragraphs: string[] }
export interface BlogPost {
  slug: string;
  title: string;
  description: string; // 140-160 char meta description
  country: string;
  destinationSlug: string; // must match src/data/destinations.ts
  packageSlugs: string[]; // related package slugs, may be empty
  category: BlogCategory;
  published: string; // ISO date YYYY-MM-DD
  intro: string;
  sections: BlogSection[];
}
