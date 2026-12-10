import { Link } from "@tanstack/react-router";
import { Clock3, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Logo } from "./Logo";
import { AtolMark, IataMark } from "./TrustBadges";
import { site, whatsappUrl } from "@/data/site";
import { popularSlugs, getDestination } from "@/data/destinations";
import { getType } from "@/data/holidayTypes";
import { WhatsAppIcon } from "./WhatsAppIcon";

const footerTypes = ["all-inclusive", "honeymoon", "family", "multi-centre", "safari", "winter-sun"]
  .map((slug) => getType(slug)).filter((type) => type !== undefined);

export function Footer() {
  return (
    <footer className="bg-forest-deep text-cream/80">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">A UK holiday company planning tailor-made trips around the world, with flights, hotels and transfers arranged by one team.</p>
          <div className="mt-5 flex gap-3">
            {[[Facebook, site.social.facebook, "Facebook"], [Instagram, site.social.instagram, "Instagram"], [Youtube, site.social.youtube, "YouTube"]].map(([Icon, href, label]) => {
              const SocialIcon = Icon as typeof Facebook;
              return <a key={label as string} href={href as string} aria-label={label as string} className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 hover:border-accent hover:text-accent"><SocialIcon className="h-4 w-4" /></a>;
            })}
          </div>
          <a href={site.trustpilotUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm text-cream underline underline-offset-4 hover:text-glow">Read our reviews on Trustpilot ↗</a>
        </div>
        <nav aria-label="Explore holidays">
          <h2 className="font-display text-lg text-cream">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/destinations" className="hover:text-accent">All destinations</Link></li>
            {popularSlugs.slice(0, 4).map((slug) => { const destination = getDestination(slug); return destination ? <li key={slug}><Link to="/destinations/$slug" params={{ slug }} className="hover:text-accent">{destination.name} holidays</Link></li> : null; })}
            <li><Link to="/special-offers" className="text-accent">Special offers</Link></li>
            <li><Link to="/blog" className="hover:text-accent">Travel guides</Link></li>
          </ul>
        </nav>
        <nav aria-label="Useful links">
          <h2 className="font-display text-lg text-cream">Useful links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-accent">About us</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact us</Link></li>
            <li><Link to="/faqs" className="hover:text-accent">FAQs</Link></li>
            <li><Link to="/enquire" className="hover:text-accent">Enquire now</Link></li>
            {footerTypes.slice(0, 3).map((type) => <li key={type.slug}><Link to="/holiday-types/$slug" params={{ slug: type.slug }} className="hover:text-accent">{type.name} holidays</Link></li>)}
            <li><Link to="/privacy-policy" className="hover:text-accent">Privacy policy</Link></li>
            <li><Link to="/terms" className="hover:text-accent">Terms &amp; conditions</Link></li>
            <li><Link to="/disclaimer" className="hover:text-accent">Disclaimer</Link></li>
            <li><Link to="/online-safety" className="hover:text-accent">Online safety notice</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-lg text-cream">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{site.address.line1}, {site.address.town}, {site.address.region}, {site.address.postcode}</p>
            <p className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-accent" /><a href={`tel:${site.phoneIntl}`}>{site.phone}</a></p>
            <p className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-accent" /><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="flex gap-2"><WhatsAppIcon className="h-4 w-4 shrink-0 text-accent" /><a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp us</a></p>
            <p className="flex gap-2"><Clock3 className="h-4 w-4 shrink-0 text-accent" /><span>{site.visitNote}</span></p>
          </address>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col gap-6 py-7 text-xs md:flex-row md:items-center">
          <div className="flex shrink-0 flex-col gap-4 text-cream"><div className="flex flex-wrap gap-5"><AtolMark /><IataMark /></div></div>
          <p className="leading-relaxed text-cream/60">Many of the flights and flight-inclusive holidays on this website are financially protected by the ATOL scheme. ATOL protection does not apply to all holiday and travel services. Please ask us to confirm the protection applicable to your booking. If you do not receive an ATOL Certificate, the booking will not be ATOL protected; if parts of your trip are not listed on it, those parts are not protected. For more information visit www.caa.co.uk.</p>
        </div>
        <p className="container-x pb-7 text-xs text-cream/50">© {new Date().getFullYear()} {site.name} · {site.domain}</p>
      </div>
    </footer>
  );
}