import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

// SAMPLE reviews only. Replace with genuine, verifiable customer feedback before launch.
const samples = [
  { name: "Sample review · Couple, Surrey", trip: "Maldives", text: "Placeholder: a short line about how the consultant matched the resort to what we wanted and handled the seaplane timings." },
  { name: "Sample review · Family of four, Kent", trip: "USA road trip", text: "Placeholder: a note about the route being paced well for children and the car hire being ready on arrival." },
  { name: "Sample review · Friends, London", trip: "Prague, Budapest & Krakow", text: "Placeholder: a comment about the city-to-city transfers running smoothly and hotels being central." },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % samples.length), 8000); return () => clearInterval(t); }, []);
  const s = samples[i]!;
  return (
    <section className="bg-sand/50 py-24" aria-labelledby="t-h">
      <div className="container-x max-w-3xl text-center">
        <p className="eyebrow">Traveller stories</p>
        <h2 id="t-h" className="mt-2 text-3xl text-primary md:text-4xl">What our travellers say</h2>
        <p className="mt-2 text-xs text-muted-foreground">Sample reviews shown for layout. Real reviews will be added.</p>
        <figure key={i} className="mt-10 animate-fade-up">
          <Quote className="mx-auto h-8 w-8 text-accent" aria-hidden />
          <blockquote className="mt-4 font-display text-2xl leading-relaxed text-primary">“{s.text}”</blockquote>
          <figcaption className="mt-5 text-sm text-muted-foreground">{s.name} · {s.trip}</figcaption>
        </figure>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={() => setI((i + samples.length - 1) % samples.length)} aria-label="Previous review" className="grid h-10 w-10 place-items-center rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-cream"><ChevronLeft className="h-4 w-4" /></button>
          <button onClick={() => setI((i + 1) % samples.length)} aria-label="Next review" className="grid h-10 w-10 place-items-center rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-cream"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  );
}
