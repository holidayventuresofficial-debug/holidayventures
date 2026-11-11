import { useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinations } from "@/data/destinations";

const ukPhone = /^(?:(?:\+44\s?|0)(?:\d\s?){9,10})$/;
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().regex(ukPhone, "Please enter a UK phone number, e.g. 07700 900123"),
  destination: z.string().min(1, "Choose a destination"),
  dates: z.string().trim().min(1, "Tell us roughly when").max(100),
  travellers: z.string().min(1, "How many are travelling?"),
  budget: z.string().max(50).optional(),
  message: z.string().trim().max(2000).optional(),
});
type Errors = Partial<Record<keyof z.infer<typeof enquirySchema>, string>>;

export function EnquiryForm({ defaultDestination = "", packageTitle }: { defaultDestination?: string; packageTitle?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<string | null>(null);
  const input = "mt-1 w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

  if (done) return (
    <div className="rounded-3xl bg-card p-8 text-center shadow-soft" role="status">
      <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
      <h3 className="mt-4 text-2xl text-primary">Thank you, {done}</h3>
      <p className="mt-2 text-muted-foreground">Your enquiry has been received. A travel consultant will review it and contact you, usually within one working day, with suggested options and a quote.</p>
    </div>
  );

  return (
    <form
      noValidate
      className="grid gap-4 rounded-3xl bg-card p-6 shadow-soft md:grid-cols-2 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        const r = enquirySchema.safeParse(data);
        if (!r.success) { setErrors(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message]))); return; }
        setErrors({});
        setDone(r.data.name.split(" ")[0] ?? r.data.name);
      }}
    >
      {packageTitle && <input type="hidden" name="package" value={packageTitle} />}
      {([["name","Full name","text"],["email","Email","email"],["phone","Phone","tel"],["dates","Travel dates","text"]] as const).map(([n, l, t]) => (
        <label key={n} className="text-sm font-medium text-primary">{l}
          <input name={n} type={t} className={input} placeholder={n === "dates" ? "e.g. late March 2027, 10 nights" : n === "phone" ? "07700 900123" : ""} aria-invalid={!!errors[n]} />
          {errors[n] && <span className="mt-1 block text-xs text-destructive">{errors[n]}</span>}
        </label>
      ))}
      <label className="text-sm font-medium text-primary">Destination
        <select name="destination" defaultValue={defaultDestination} className={input} aria-invalid={!!errors.destination}>
          <option value="">Select…</option>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}<option value="not-sure">Not sure yet</option>
        </select>{errors.destination && <span className="mt-1 block text-xs text-destructive">{errors.destination}</span>}
      </label>
      <label className="text-sm font-medium text-primary">Travellers
        <select name="travellers" defaultValue="2" className={input}>{["1","2","3","4","5","6+"].map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <label className="text-sm font-medium text-primary md:col-span-2">Budget per person (optional)
        <select name="budget" className={input}><option value="">Flexible</option>{["Under £1,000","£1,000–£2,000","£2,000–£3,500","£3,500–£5,000","£5,000+"].map((b) => <option key={b}>{b}</option>)}</select>
      </label>
      <label className="text-sm font-medium text-primary md:col-span-2">Anything else? (optional)
        <textarea name="message" rows={4} className={input} defaultValue={packageTitle ? `I'm interested in: ${packageTitle}` : ""} placeholder="Occasion, room preferences, departure airport…" />
      </label>
      <div className="md:col-span-2"><Button type="submit" variant="cta" size="xl" className="w-full md:w-auto">Send enquiry</Button>
        <p className="mt-3 text-xs text-muted-foreground">We only use your details to respond to this enquiry. See our privacy policy.</p></div>
    </form>
  );
}
