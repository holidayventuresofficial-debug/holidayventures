import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { destinations } from "@/data/destinations";
import { Button } from "@/components/ui/button";

const months = ["Any month","January","February","March","April","May","June","July","August","September","October","November","December"];

export function SearchBar() {
  const nav = useNavigate();
  const [dest, setDest] = useState("");
  const [month, setMonth] = useState("Any month");
  const [pax, setPax] = useState("2");
  const [budget, setBudget] = useState("");
  const field = "w-full bg-transparent text-sm font-medium text-primary outline-none";
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); nav({ to: "/special-offers", search: { destination: dest || undefined, maxPrice: budget ? Number(budget) : undefined } }); }}
      className="grid gap-px overflow-hidden rounded-3xl bg-border shadow-lift sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]"
      aria-label="Search holidays"
    >
      <label className="bg-card px-5 py-3"><span className="block text-[10px] uppercase tracking-widest text-muted-foreground">Destination</span>
        <select value={dest} onChange={(e) => setDest(e.target.value)} className={field}><option value="">Anywhere</option>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label>
      <label className="bg-card px-5 py-3"><span className="block text-[10px] uppercase tracking-widest text-muted-foreground">Month</span>
        <select value={month} onChange={(e) => setMonth(e.target.value)} className={field}>{months.map((m) => <option key={m}>{m}</option>)}</select></label>
      <label className="bg-card px-5 py-3"><span className="block text-[10px] uppercase tracking-widest text-muted-foreground">Travellers</span>
        <select value={pax} onChange={(e) => setPax(e.target.value)} className={field}>{["1","2","3","4","5","6+"].map((n) => <option key={n} value={n}>{n} {n === "1" ? "adult" : "travellers"}</option>)}</select></label>
      <label className="bg-card px-5 py-3"><span className="block text-[10px] uppercase tracking-widest text-muted-foreground">Budget pp</span>
        <select value={budget} onChange={(e) => setBudget(e.target.value)} className={field}><option value="">Any budget</option>{[750,1000,1500,2500,5000,7500].map((b) => <option key={b} value={b}>Up to £{b.toLocaleString("en-GB")}</option>)}</select></label>
      <div className="bg-card p-2"><Button type="submit" variant="cta" size="xl" className="h-full w-full"><Search /> Search</Button></div>
    </form>
  );
}
