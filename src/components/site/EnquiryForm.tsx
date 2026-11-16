import { useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinations } from "@/data/destinations";
import { supabase } from "@/integrations/supabase/client";

const ukPhone = /^(?:(?:\+44\s?|0)(?:\d\s?){9,10})$/;
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  destination: z.string().min(1, "Choose a destination"),
  travelDate: z.string().optional(),
  travellers: z.coerce.number().int().min(1, "How many are travelling?").max(30),
  budget: z.string().max(50).optional(),
  message: z.string().trim().min(10, "Please tell us a little more").max(2000),
  consent: z.string({ required_error: "Please agree to the Privacy Policy" }).refine((v) => v === "on", "Please agree to the Privacy Policy"),
  company: z.string().max(0).optional(),
});
type FormValues = z.infer<typeof enquirySchema>;
type Errors = Partial<Record<keyof FormValues, string>>;

export function EnquiryForm({ defaultDestination = "", packageTitle, source = "website" }: { defaultDestination?: string; packageTitle?: string; source?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const input = "mt-1 w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFailed(false);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const r = enquirySchema.safeParse(data);
    if (!r.success) { setErrors(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message])) as Errors); return; }
    if (r.data.company) return;
    if (r.data.phone && !ukPhone.test(r.data.phone)) { setErrors({ phone: "Please enter a UK phone number, e.g. 07700 900123" }); return; }
    setErrors({});
    setSending(true);
    const { error } = await supabase.from("contact_submissions").insert({
      full_name: r.data.name,
      email: r.data.email,
      phone: r.data.phone || null,
      destination: r.data.destination,
      travel_date: r.data.travelDate || null,
      travellers: r.data.travellers,
      message: r.data.message,
      package_title: packageTitle || null,
      source,
      consent: true,
    });
    setSending(false);
    if (error) { setFailed(true); return; }
    setDone(r.data.name.split(" ")[0] ?? r.data.name);
  }

  if (done) return (
    <div className="rounded-3xl bg-card p-8 text-center shadow-soft" role="status">
      <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
      <h3 className="mt-4 text-2xl text-primary">Thank you, {done}</h3>
      <p className="mt-2 text-muted-foreground">Your enquiry has been received. A travel consultant will review it and contact you with suggested options and a quote.</p>
    </div>
  );

  return (
    <form noValidate className="grid gap-4 rounded-3xl bg-card p-6 shadow-soft md:grid-cols-2 md:p-8" onSubmit={submit}>
      {packageTitle && <input type="hidden" name="package" value={packageTitle} />}
      <label className="text-sm font-medium text-primary">Full name
        <input name="name" type="text" autoComplete="name" className={input} aria-invalid={!!errors.name} />
        {errors.name && <span className="mt-1 block text-xs text-destructive">{errors.name}</span>}
      </label>
      <label className="text-sm font-medium text-primary">Email
        <input name="email" type="email" autoComplete="email" className={input} aria-invalid={!!errors.email} />
        {errors.email && <span className="mt-1 block text-xs text-destructive">{errors.email}</span>}
      </label>
      <label className="text-sm font-medium text-primary">Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" className={input} placeholder="07700 900123" aria-invalid={!!errors.phone} />
        {errors.phone && <span className="mt-1 block text-xs text-destructive">{errors.phone}</span>}
      </label>
      <label className="text-sm font-medium text-primary">Destination of interest
        <select name="destination" defaultValue={defaultDestination} className={input} aria-invalid={!!errors.destination}>
          <option value="">Select…</option>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}<option value="not-sure">Not sure yet</option>
        </select>{errors.destination && <span className="mt-1 block text-xs text-destructive">{errors.destination}</span>}
      </label>
      <label className="text-sm font-medium text-primary">Travel date
        <input name="travelDate" type="date" className={input} />
      </label>
      <label className="text-sm font-medium text-primary">Number of travellers
        <select name="travellers" defaultValue="2" className={input} aria-invalid={!!errors.travellers}>{Array.from({ length: 20 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}</select>
        {errors.travellers && <span className="mt-1 block text-xs text-destructive">{errors.travellers}</span>}
      </label>
      <label className="text-sm font-medium text-primary md:col-span-2">Budget per person (optional)
        <select name="budget" className={input}><option value="">Flexible</option>{["Under £1,000","£1,000–£2,000","£2,000–£3,500","£3,500–£5,000","£5,000+"].map((b) => <option key={b}>{b}</option>)}</select>
      </label>
      <label className="text-sm font-medium text-primary md:col-span-2">Message
        <textarea name="message" rows={4} className={input} defaultValue={packageTitle ? `I'm interested in: ${packageTitle}` : ""} placeholder="Occasion, room preferences, departure airport…" aria-invalid={!!errors.message} />
        {errors.message && <span className="mt-1 block text-xs text-destructive">{errors.message}</span>}
      </label>
      <label className="hidden" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      <label className="flex items-start gap-3 text-sm text-muted-foreground md:col-span-2">
        <input name="consent" type="checkbox" className="mt-1 h-4 w-4 rounded border-input text-accent focus:ring-accent" aria-invalid={!!errors.consent} />
        <span>I agree to the <a href="/privacy-policy" className="text-accent underline">Privacy Policy</a> and to Holiday Ventures contacting me about this enquiry.</span>
      </label>
      {errors.consent && <span className="text-xs text-destructive md:col-span-2">{errors.consent}</span>}
      {failed && <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive md:col-span-2" role="alert">We could not save your enquiry just now. Please try again, call 0203 627 9555 or use WhatsApp.</p>}
      <div className="md:col-span-2"><Button type="submit" variant="cta" size="xl" className="w-full md:w-auto" disabled={sending}>{sending && <Loader2 className="animate-spin" />}Send enquiry</Button>
        <p className="mt-3 text-xs text-muted-foreground">We only use your details to respond to this enquiry.</p></div>
    </form>
  );
}
