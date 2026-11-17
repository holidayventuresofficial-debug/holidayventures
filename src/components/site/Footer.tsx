import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { AtolMark, IataMark } from "./TrustBadges";
import { site, whatsappUrl } from "@/data/site";

const quickLinks = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/special-offers", "Holiday Packages"],
  ["/blog", "Blogs"],
  ["/contact", "Contact Us"],
] as const;

const legalLinks = [
  ["/privacy-policy", "Privacy Policy"],
  ["/terms-and-conditions", "Terms & Conditions"],
  ["/disclaimer", "Disclaimer"],
  ["/online-safety", "Online Safety Notice"],
] as const;

export function Footer() {
  return (
    <footer className="border-t-4 border-glow bg-forest-deep text-cream/85">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light className="h-16 max-w-48" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">Holiday Ventures is a UK travel company creating tailor-made holidays, spiritual journeys, city breaks, beach escapes and group tours from our Hayes office.</p>
          <div className="mt-6 flex gap-3">
            {[[Facebook, site.social.facebook, "Facebook"], [Instagram, site.social.instagram, "Instagram"], [Youtube, site.social.youtube, "YouTube"]].map(([Icon, href, label]) => {
              const I = Icon as typeof Facebook;
              return <a key={label as string} href={href as string} aria-label={label as string} className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 transition hover:border-sky hover:text-sky"><I className="h-4 w-4" /></a>;
            })}
          </div>
        </div>
        <nav aria-label="Quick links">
          <p className="font-display text-lg text-cream">Quick Links</p>
          <ul className="mt-4 space-y-2 text-sm">{quickLinks.map(([to, label]) => <li key={to}><Link to={to} className="transition hover:text-sky">{label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Legal">
          <p className="font-display text-lg text-cream">Legal</p>
          <ul className="mt-4 space-y-2 text-sm">{legalLinks.map(([to, label]) => <li key={to}><Link to={to} className="transition hover:text-sky">{label}</Link></li>)}</ul>
        </nav>
        <address className="text-sm not-italic">
          <p className="font-display text-lg text-cream">Contact</p>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-glow" /><a href={`mailto:${site.email}`} className="transition hover:text-sky">{site.email}</a></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-glow" /><a href={`tel:${site.phoneIntl}`} className="transition hover:text-sky">Tel {site.phone}</a></li>
            <li><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="transition hover:text-sky">WhatsApp</a></li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-glow" /><span>Office 2, 58 Coldharbour Lane, Hayes, England, UB3 3ES</span></li>
          </ul>
        </address>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col gap-5 py-7 text-xs md:flex-row md:items-center md:justify-between">
          <p className="text-cream/70">© 2026 Holiday Ventures. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5 text-cream"><AtolMark /><IataMark /></div>
        </div>
      </div>
    </footer>
  );
}
