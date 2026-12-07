import { useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinations } from "@/data/destinations";
import { holidayTypes } from "@/data/holidayTypes";
import { site } from "@/data/site";

const ukPhone = /^(?:(?:\+44\s?|0)(?:\d\s?){9,10})$/;
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().regex(ukPhone, "Please enter a UK phone number, e.g. 07700 900123"),
  destination: z.string().min(1, "Choose a destination"),
  departureDate: z.string().min(1, "Choose an approximate departure date"),
  returnDate: z.string().min(1, "Choose an approximate return date"),
  adults: z.coerce.number().int().min(1, "At least one adult is required").max(12),
  children: z.coerce.number().int().min(0).max(12),
  childrenAges: z.string().max(80).optional(),
  holidayType: z.string().min(1, "Choose a holiday type"),
  preferredContact: z.enum(["email", "phone", "whatsapp"]),
  budget: z.string().max(50).optional(),
  departureAirport: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10, "Please tell us a little about the holiday you have in mind").max(2000),
  privacyConsent: z.preprocess((value) => value === true || value === "true", z.boolean().refine(Boolean, "Please agree to the privacy notice")),
  website: z.string().max(0).optional(),
  package: z.string().max(160).optional(),
}).superRefine((data, ctx) => {
  if (data.returnDate < data.departureDate) ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Return date must be after departure" });
});
type Errors = Partial<Record<keyof z.infer<typeof enquirySchema>, string>>;

export function EnquiryForm({ defaultDestination = "", packageTitle }: { defaultDestination?: string; packageTitle?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [preparedEmail, setPreparedEmail] = useState<{ name: string; body: string } | null>(null);
  const input = "mt-1 w-full rounded-lg border border-input bg-card px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

  if (preparedEmail) return <div className="rounded-lg border bg-card p-6 shadow-soft" role="status">
    <CheckCircle2 className="h-10 w-10 text-accent" />
    <h3 className="mt-4 text-2xl text-primary">Your enquiry is ready, {preparedEmail.name}</h3>
    <p className="mt-2 text-muted-foreground">Your email app should open with the enquiry addressed to {site.email}. It has not been sent until you press Send. If it did not open, email us directly and copy the details below.</p>
    <label className="mt-5 block text-sm font-medium text-primary">Enquiry details<textarea readOnly rows={8} value={preparedEmail.body} className={`${input} font-normal`} onFocus={(event) => event.currentTarget.select()} /></label>
    <Button type="button" variant="outline" className="mt-4" onClick={() => setPreparedEmail(null)}>Edit enquiry</Button>
  </div>;

  return (
    <form
      noValidate
      className="relative grid gap-4 rounded-lg border bg-card p-5 shadow-soft md:grid-cols-2 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData) as Record<string, string>;
        data["privacyConsent"] = formData.get("privacyConsent") === "on" ? "true" : "false";
        if (formData.get("website")) return;
        const r = enquirySchema.safeParse(data);
        if (!r.success) {
          const nextErrors: Errors = {};
          for (const issue of r.error.issues) {
            const key = issue.path[0];
            if (typeof key === "string") nextErrors[key as keyof Errors] = issue.message;
          }
          setErrors(nextErrors);
          return;
        }
        setErrors({});
        const destinationName = destinations.find((destination) => destination.slug === r.data.destination)?.name ?? r.data.destination;
        const body = [
          `Name: ${r.data.name}`, `Email: ${r.data.email}`, `Phone: ${r.data.phone}`, `Preferred contact: ${r.data.preferredContact}`,
          `Destination: ${destinationName}`, `Holiday type: ${r.data.holidayType}`, `Departure: ${r.data.departureDate}`, `Return: ${r.data.returnDate}`,
          `Adults: ${r.data.adults}`, `Children: ${r.data.children}${r.data.childrenAges ? ` (ages: ${r.data.childrenAges})` : ""}`,
          `Departure airport: ${r.data.departureAirport || "Flexible"}`, `Budget: ${r.data.budget || "Flexible"}`,
          `Package: ${r.data.package || "Not specified"}`, "", "Message:", r.data.message,
        ].join("\n");
        setPreparedEmail({ name: r.data.name.split(" ")[0] ?? r.data.name, body });
        const subject = `Holiday enquiry — ${destinationName}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }}
    >
      {packageTitle && <input type="hidden" name="package" value={packageTitle} />}
      <label className="text-sm font-medium text-primary">Full name<input name="name" autoComplete="name" className={input} aria-invalid={!!errors.name} />{errors.name && <span className="mt-1 block text-xs text-destructive">{errors.name}</span>}</label>
      <label className="text-sm font-medium text-primary">Email<input name="email" type="email" autoComplete="email" className={input} aria-invalid={!!errors.email} />{errors.email && <span className="mt-1 block text-xs text-destructive">{errors.email}</span>}</label>
      <label className="text-sm font-medium text-primary">Phone<input name="phone" type="tel" autoComplete="tel" placeholder="07700 900123" className={input} aria-invalid={!!errors.phone} />{errors.phone && <span className="mt-1 block text-xs text-destructive">{errors.phone}</span>}</label>
      <label className="text-sm font-medium text-primary">Preferred contact
        <select name="preferredContact" defaultValue="email" className={input}><option value="email">Email</option><option value="phone">Phone</option><option value="whatsapp">WhatsApp</option></select>
      </label>
      <label className="text-sm font-medium text-primary">Destination
        <select name="destination" defaultValue={defaultDestination} className={input} aria-invalid={!!errors.destination}>
          <option value="">Select…</option>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}<option value="not-sure">Not sure yet</option>
        </select>{errors.destination && <span className="mt-1 block text-xs text-destructive">{errors.destination}</span>}
      </label>
      <label className="text-sm font-medium text-primary">Holiday type
        <select name="holidayType" defaultValue="" className={input} aria-invalid={!!errors.holidayType}><option value="">Select…</option>{holidayTypes.map((type) => <option key={type.slug} value={type.name}>{type.name}</option>)}<option value="not-sure">Not sure yet</option></select>
        {errors.holidayType && <span className="mt-1 block text-xs text-destructive">{errors.holidayType}</span>}
      </label>
      <label className="text-sm font-medium text-primary">Departure date<input name="departureDate" type="date" className={input} aria-invalid={!!errors.departureDate} />{errors.departureDate && <span className="mt-1 block text-xs text-destructive">{errors.departureDate}</span>}</label>
      <label className="text-sm font-medium text-primary">Return date<input name="returnDate" type="date" className={input} aria-invalid={!!errors.returnDate} />{errors.returnDate && <span className="mt-1 block text-xs text-destructive">{errors.returnDate}</span>}</label>
      <label className="text-sm font-medium text-primary">Adults<input name="adults" type="number" min="1" max="12" defaultValue="2" className={input} aria-invalid={!!errors.adults} />{errors.adults && <span className="mt-1 block text-xs text-destructive">{errors.adults}</span>}</label>
      <label className="text-sm font-medium text-primary">Children<input name="children" type="number" min="0" max="12" defaultValue="0" className={input} aria-invalid={!!errors.children} />{errors.children && <span className="mt-1 block text-xs text-destructive">{errors.children}</span>}</label>
      <label className="text-sm font-medium text-primary">Children's ages (optional)<input name="childrenAges" className={input} placeholder="e.g. 4 and 8" /></label>
      <label className="text-sm font-medium text-primary">Departure airport (optional)<input name="departureAirport" className={input} placeholder="e.g. London Heathrow" /></label>
      <label className="text-sm font-medium text-primary md:col-span-2">Budget per person (optional)
        <select name="budget" className={input}><option value="">Flexible</option>{["Under £1,000","£1,000–£2,000","£2,000–£3,500","£3,500–£5,000","£5,000+"].map((b) => <option key={b}>{b}</option>)}</select>
      </label>
      <label className="text-sm font-medium text-primary md:col-span-2">Tell us what you have in mind
        <textarea name="message" required rows={4} className={input} defaultValue={packageTitle ? `I'm interested in: ${packageTitle}.` : ""} placeholder="Occasion, preferred hotels, room needs or anything else that will help us plan…" aria-invalid={!!errors.message} />
        {errors.message && <span className="mt-1 block text-xs text-destructive">{errors.message}</span>}
      </label>
      <label className="flex items-start gap-3 text-sm text-muted-foreground md:col-span-2"><input type="checkbox" name="privacyConsent" className="mt-1 h-4 w-4 accent-accent" aria-invalid={!!errors.privacyConsent} />
        <span>I agree that Holiday Ventures may use my details to respond to this enquiry. See the <a href="/privacy-policy" className="text-accent underline">privacy policy</a>.{errors.privacyConsent && <span className="mt-1 block text-xs text-destructive">{errors.privacyConsent}</span>}</span>
      </label>
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"><label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="md:col-span-2"><Button type="submit" variant="cta" size="xl" className="w-full md:w-auto">Prepare enquiry email</Button>
        <p className="mt-3 text-xs text-muted-foreground">Your email app will open with the details above. You will need to press Send to submit the enquiry.</p></div>
    </form>
  );
}
