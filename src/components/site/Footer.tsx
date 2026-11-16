import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { AtolMark, IataMark } from "./TrustBadges";
import { site } from "@/data/site";
import { popularSlugs, getDestination } from "@/data/destinations";
import { getType } from "@/data/holidayTypes";

export function Footer() {
  const types = ["all-inclusive", "honeymoon", "family", "multi-centre", "safari", "winter-sun"].map((s) => getType(s)!);
  return (
    <footer className="bg-forest-deep text-cream/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">A UK holiday company planning tailor-made trips around the world, with flights, hotels and transfers arranged by one team you can call.</p>
          <address className="mt-6 space-y-2 text-sm not-italic">
            <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" />{site.address.line1}, {site.address.town}, {site.address.region}, {site.address.postcode}</p>
            <p className="pl-6 text-cream/60">{site.visitNote}</p>
            <p className="flex gap-2"><Phone className="h-4 w-4 text-accent" /><a href={`tel:${site.phoneIntl}`}>{site.phone}</a></p>
            <p className="flex gap-2"><Mail className="h-4 w-4 text-accent" /><a href={`mailto:${site.email}`}>{site.email}</a></p>
          </address>
          <div className="mt-6 flex gap-3">
            {[[Facebook, site.social.facebook, "Facebook"], [Instagram, site.social.instagram, "Instagram"], [Youtube, site.social.youtube, "YouTube"]].map(([Icon, href, label]) => {
              const I = Icon as typeof Facebook;
              return <a key={label as string} href={href as string} aria-label={label as string} className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 hover:border-accent hover:text-accent"><I className="h-4 w-4" /></a>;
            })}
          </div>
        </div>
        <nav aria-label="Destinations"><p className="font-display text-lg text-cream">Destinations</p><ul className="mt-4 space-y-2 text-sm">{popularSlugs.map((s) => { const d = getDestination(s)!; return <li key={s}><Link to="/destinations/$slug" params={{ slug: s }} className="hover:text-accent">{d.name} holidays</Link></li>; })}<li><Link to="/destinations" className="text-accent">All destinations</Link></li></ul></nav>
        <nav aria-label="Holiday types"><p className="font-display text-lg text-cream">Holiday types</p><ul className="mt-4 space-y-2 text-sm">{types.map((t) => <li key={t.slug}><Link to="/holiday-types/$slug" params={{ slug: t.slug }} className="hover:text-accent">{t.name} holidays</Link></li>)}<li><Link to="/special-offers" className="text-accent">Special offers</Link></li></ul></nav>
        <nav aria-label="Company"><p className="font-display text-lg text-cream">Company</p><ul className="mt-4 space-y-2 text-sm">
          {([["/about","About us"],["/blog","Travel blog"],["/faqs","FAQs"],["/contact","Contact us"],["/enquire","Enquire now"],["/online-safety","Online safety notice"],["/privacy-policy","Privacy policy"],["/terms","Terms & conditions"],["/disclaimer","Disclaimer"]] as const).map(([to, l]) => <li key={to}><Link to={to} className="hover:text-accent">{l}</Link></li>)}
        </ul></nav>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col gap-6 py-8 text-xs md:flex-row md:items-center">
          <div className="flex shrink-0 flex-col gap-4 text-cream">
            <div className="flex gap-5"><AtolMark /><IataMark /></div>
            <div className="rounded-xl border border-cream/20 px-4 py-3 text-xs" data-trustpilot-trustbox-placeholder>
              <strong className="block text-cream">Trustpilot</strong>
              <span className="mt-1 block text-cream/60">TrustBox placeholder — replace with the official embed when the profile is live.</span>
            </div>
          </div>
          <p className="leading-relaxed text-cream/60">
            Many of the flights and flight-inclusive holidays on this website are financially protected by the ATOL scheme. But ATOL protection does not apply to all holiday and travel services listed on this website. Please ask us to confirm what protection may apply to your booking. If you do not receive an ATOL Certificate then the booking will not be ATOL protected. If you do receive an ATOL Certificate but all the parts of your trip are not listed on it, those parts will not be ATOL protected. Please see our booking conditions for information, or for more information about financial protection and the ATOL Certificate go to: www.caa.co.uk. ATOL number: {site.atolNumber}.
          </p>
        </div>
        <p className="container-x pb-8 text-xs text-cream/50">© {new Date().getFullYear()} {site.name} · {site.domain}</p>
      </div>
    </footer>
  );
}
