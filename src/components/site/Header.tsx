import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { destinations } from "@/data/destinations";
import { holidayTypes } from "@/data/holidayTypes";
import { site, whatsappUrl } from "@/data/site";

type MenuName = "dest" | "types" | null;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuName>(null);
  const [mobile, setMobile] = useState(false);
  const { pathname } = useLocation();
  const onSky = pathname === "/" && !scrolled && !open;
  const solid = scrolled || Boolean(open);
  const light = !solid && !onSky;
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const close = () => { setOpen(null); setMobile(false); };

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={() => setOpen(null)}>
      <div className={`transition-all duration-700 ${solid ? "bg-cream/95 shadow-soft backdrop-blur-xl" : "bg-transparent"}`}>
        <div className="container-x flex h-18 items-center justify-between gap-4 py-3">
          <Link to="/" onClick={close} aria-label="Holiday Ventures home"><Logo light={light} /></Link>
          <nav aria-label="Main" className={`hidden items-center gap-1 lg:flex ${light ? "text-cream" : "text-primary"} ${onSky ? "sky-nav" : ""}`}>
            <button onMouseEnter={() => setOpen("dest")} onClick={() => setOpen(open === "dest" ? null : "dest")} className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium hover:text-accent" aria-expanded={open === "dest"}>Destinations <ChevronDown className="h-3.5 w-3.5" /></button>
            <button onMouseEnter={() => setOpen("types")} onClick={() => setOpen(open === "types" ? null : "types")} className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium hover:text-accent" aria-expanded={open === "types"}>Holiday Types <ChevronDown className="h-3.5 w-3.5" /></button>
            {([["/special-offers","Special Offers"],["/about","About"],["/blog","Blog"],["/contact","Contact"]] as const).map(([to, label]) => (
              <Link key={to} to={to} onMouseEnter={() => setOpen(null)} className="rounded-full px-3 py-2 text-sm font-medium hover:text-accent" activeProps={{ className: "text-accent" }}>{label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={`tel:${site.phoneIntl}`} className={`hidden text-sm font-semibold xl:block ${light ? "text-cream" : "text-primary"} ${onSky ? "sky-nav" : ""}`}>{site.phone}</a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid h-10 w-10 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-soft transition hover:scale-105"><WhatsAppIcon /></a>
            <Button asChild variant="cta" className="hidden h-10 px-5 sm:inline-flex"><Link to="/enquire">Enquire Now</Link></Button>
            <button onClick={() => setMobile(true)} className={`grid h-10 w-10 place-items-center lg:hidden ${light ? "text-cream" : "text-primary"}`} aria-label="Open menu"><Menu /></button>
          </div>
        </div>
        {open && (
          <div className="hidden border-t bg-cream lg:block animate-fade-up" style={{ animationDuration: ".5s" }}>
            <div className="container-x max-h-[70vh] overflow-auto py-8">
              {open === "dest" ? (
                <>
                  <ul className="grid grid-cols-6 gap-x-6 gap-y-2 text-sm">
                    {destinations.map((d) => <li key={d.slug}><Link to="/destinations/$slug" params={{ slug: d.slug }} onClick={close} className="text-primary hover:text-accent">{d.name}</Link></li>)}
                  </ul>
                  <Link to="/destinations" onClick={close} className="mt-6 inline-block text-sm font-semibold text-accent">View all destinations →</Link>
                </>
              ) : (
                <div className="grid grid-cols-3 gap-8">
                  {(["Style", "Occasion", "Deals"] as const).map((g) => (
                    <div key={g}>
                      <p className="eyebrow mb-3">{g === "Style" ? "Holiday styles" : g === "Occasion" ? "Seasons & occasions" : "Deals"}</p>
                      <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                        {holidayTypes.filter((h) => h.group === g).map((h) => <li key={h.slug}><Link to="/holiday-types/$slug" params={{ slug: h.slug }} onClick={close} className="text-primary hover:text-accent">{h.name}</Link></li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {mobile && (
        <div className="fixed inset-0 z-50 overflow-auto bg-cream p-6 lg:hidden">
          <div className="flex items-center justify-between"><Logo /><button onClick={() => setMobile(false)} aria-label="Close menu" className="text-primary"><X /></button></div>
          <nav className="mt-8 space-y-6 text-primary" aria-label="Mobile">
            <details><summary className="font-display text-2xl">Destinations</summary><ul className="mt-3 grid grid-cols-2 gap-2 text-sm">{destinations.map((d) => <li key={d.slug}><Link to="/destinations/$slug" params={{ slug: d.slug }} onClick={close}>{d.name}</Link></li>)}</ul></details>
            <details><summary className="font-display text-2xl">Holiday Types</summary><ul className="mt-3 grid grid-cols-2 gap-2 text-sm">{holidayTypes.map((h) => <li key={h.slug}><Link to="/holiday-types/$slug" params={{ slug: h.slug }} onClick={close}>{h.name}</Link></li>)}</ul></details>
            {([["/special-offers","Special Offers"],["/about","About"],["/blog","Blog"],["/contact","Contact"]] as const).map(([to, l]) => <Link key={to} to={to} onClick={close} className="block font-display text-2xl">{l}</Link>)}
            <Button asChild variant="cta" size="xl" className="w-full"><Link to="/enquire" onClick={close}>Enquire Now</Link></Button>
            <a href={`tel:${site.phoneIntl}`} className="block text-center font-semibold">Call {site.phone}</a>
          </nav>
        </div>
      )}
    </header>
  );
}
