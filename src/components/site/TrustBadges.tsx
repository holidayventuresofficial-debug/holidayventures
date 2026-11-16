import { ShieldCheck, Lock, Headphones, Plane } from "lucide-react";
import { site } from "@/data/site";

// Text-based ATOL / IATA marks. Replace with official artwork once licence numbers are confirmed.
export function AtolMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} title={`ATOL protected · ${site.atolNumber}`}>
      <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-current text-[8px] font-bold tracking-tight">ATOL</span>
      <span className="text-[11px] leading-tight">ATOL Protected<br /><span className="opacity-70">{site.atolNumber}</span></span>
    </span>
  );
}
export function IataMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} title={`IATA accredited · ${site.iataNumber}`}>
      <span className="rounded border-2 border-current px-1 text-[10px] font-bold italic">IATA</span>
      <span className="text-[11px] leading-tight">IATA Accredited<br /><span className="opacity-70">{site.iataNumber}</span></span>
    </span>
  );
}

export function TrustStrip() {
  const items = [
    { icon: ShieldCheck, title: "ATOL protected", text: `Flight-inclusive packages protected · ${site.atolNumber}` },
    { icon: Plane, title: "IATA accredited", text: `Our own IATA licence · ${site.iataNumber}` },
    { icon: Lock, title: "Secure payments", text: "Encrypted card payments and clear payment schedules" },
    { icon: Headphones, title: "24/7 support", text: "A real person to call while you're away" },
  ];
  return (
    <section aria-label="Why you can book with confidence" className="relative z-10 -mt-10">
      <div className="container-x">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border shadow-soft lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3 bg-card p-5">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-display text-base text-primary">{title}</p>
                <p className="text-xs text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
