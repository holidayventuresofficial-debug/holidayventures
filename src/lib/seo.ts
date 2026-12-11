import { site } from "@/data/site";
import type { FaqItem } from "@/components/site/Faq";

type Crumb = { name: string; path: string };

export function pageMeta(opts: { title: string; description: string; path: string; image?: string | undefined; type?: string }) {
  const url = `${site.url}${opts.path}`;
  const meta: Array<Record<string, string>> = [
    { title: opts.title },
    { name: "description", content: opts.description },
    { property: "og:title", content: opts.title },
    { property: "og:description", content: opts.description },
    { property: "og:type", content: opts.type ?? "website" },
    { property: "og:url", content: url },
    { property: "og:locale", content: "en_GB" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: opts.title },
    { name: "twitter:description", content: opts.description },
  ];
  if (opts.image) meta.push({ property: "og:image", content: opts.image }, { name: "twitter:image", content: opts.image });
  return { meta, links: [{ rel: "canonical", href: url }] };
}

export const ldScript = (data: object) => ({ type: "application/ld+json", children: JSON.stringify(data) });

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.path}` })),
});

export const faqLd = (faqs: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const orgLd = () => ({
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "LocalBusiness", "Organization"],
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phoneIntl,
  sameAs: [site.social.instagram, site.social.youtube, site.social.facebook],
  address: { "@type": "PostalAddress", streetAddress: site.address.line1, addressLocality: site.address.town, addressRegion: site.address.region, postalCode: site.address.postcode, addressCountry: site.address.country },
  areaServed: "GB",
  priceRange: "££–££££",
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  potentialAction: { "@type": "SearchAction", target: `${site.url}/special-offers?q={search_term_string}`, "query-input": "required name=search_term_string" },
});
