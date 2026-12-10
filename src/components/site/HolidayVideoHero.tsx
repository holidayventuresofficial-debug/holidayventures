import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/site/SearchBar";
import islandVideo from "@/assets/tropical-island.mp4.asset.json";
import islandPoster from "@/assets/tropical-island.webp.asset.json";
import resortVideo from "@/assets/resort-pool.mp4.asset.json";
import resortPoster from "@/assets/resort-pool.webp.asset.json";
import flightVideo from "@/assets/sunset-flight.mp4.asset.json";
import flightPoster from "@/assets/sunset-flight.webp.asset.json";

const clips = [
  {
    name: "Island escapes",
    description: "Aerial views of a lush tropical island and clear blue sea",
    video: islandVideo.url,
    poster: islandPoster.url,
    source: "https://www.pexels.com/video/aerial-view-of-lush-tropical-island-in-clear-sea-34301789/",
  },
  {
    name: "Luxury resorts",
    description: "A peaceful tropical resort pool surrounded by palm trees",
    video: resortVideo.url,
    poster: resortPoster.url,
    source: "https://www.pexels.com/video/luxurious-tropical-resort-pool-with-palm-trees-29897831/",
  },
  {
    name: "Sunset journeys",
    description: "An aeroplane wing against a colourful sunset sky",
    video: flightVideo.url,
    poster: flightPoster.url,
    source: "https://www.pexels.com/video/airplane-wing-16127307/",
  },
] as const;

export function HolidayVideoHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    videos.current.forEach((video, index) => {
      if (!video) return;
      if (index === active && !paused && !reducedMotion) {
        void video.play().catch(() => { /* Keep the slider moving if a browser blocks playback. */ });
      } else {
        video.pause();
      }
    });
  }, [active, paused, reducedMotion]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % clips.length);
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [active, paused, reducedMotion]);

  const move = (direction: number) => {
    setActive((current) => (current + clips.length + direction) % clips.length);
  };

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-hero text-hero-foreground" aria-labelledby="hero-h">
      <div className="absolute inset-0 -z-20 bg-hero" aria-hidden="true">
        {clips.map((clip, index) => (
          <video
            key={clip.name}
            ref={(element) => { videos.current[index] = element; }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${index === active ? "opacity-100" : "opacity-0"}`}
            src={clip.video}
            poster={clip.poster}
            muted
            autoPlay={index === active && !paused && !reducedMotion}
            loop
            playsInline
            preload={index === 0 ? "auto" : "metadata"}
            tabIndex={-1}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/55 via-forest-deep/15 to-transparent" />

      <div className="container-x flex flex-1 flex-col justify-center pb-10 pt-32 md:pt-36 lg:min-h-[100svh] lg:flex-none lg:pb-56">
        <div className="max-w-xl animate-fade-up">
          <p className="eyebrow text-hero-foreground">UK holiday specialists · ATOL & IATA licensed</p>
          <h1 id="hero-h" className="mt-5 text-5xl leading-[1.05] md:text-7xl">Your World.<br /><em>Beautifully</em> Planned.</h1>
          <p className="mt-6 max-w-md text-lg text-hero-foreground">Tailor-made holidays from the UK to 36 destinations, with flights, hotels and transfers arranged by one team. Find a little inspiration, then let us plan the rest.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="cta" size="xl"><Link to="/special-offers">Explore Holidays</Link></Button>
            <Button asChild variant="ghostLight" size="xl"><Link to="/enquire">Enquire Now</Link></Button>
          </div>
        </div>

        <div className="mt-9 flex max-w-xl flex-wrap items-center gap-3" aria-label="Holiday video controls">
          <div className="flex items-center gap-1 rounded-full border border-cream/25 bg-forest-deep/55 p-1 backdrop-blur-md">
            <Button variant="ghost" size="icon" type="button" onClick={() => move(-1)} className="rounded-full text-cream hover:bg-cream/15" aria-label="Previous holiday video" title="Previous holiday video"><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"
              type="button"
              onClick={() => {
                if (reducedMotion) {
                  setReducedMotion(false);
                  setPaused(false);
                } else {
                  setPaused((current) => !current);
                }
              }}
              className="grid h-9 w-9 place-items-center rounded-full text-cream transition-colors hover:bg-cream/15 disabled:opacity-60"
              aria-label={reducedMotion ? "Play holiday video" : paused ? "Play holiday videos" : "Pause holiday videos"}
              title={paused || reducedMotion ? "Play holiday videos" : "Pause holiday videos"}
            >
              {paused || reducedMotion ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="icon" type="button" onClick={() => move(1)} className="rounded-full text-cream hover:bg-cream/15" aria-label="Next holiday video" title="Next holiday video"><ChevronRight className="h-4 w-4" /></Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {clips.map((clip, index) => (
              <Button variant="ghost"
                key={clip.name}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                aria-label={`Show ${clip.name.toLowerCase()} video`}
                title={clip.description}
                className={`rounded-full border px-3 py-2 text-xs font-semibold backdrop-blur-md transition-colors ${index === active ? "border-glow bg-cream text-primary" : "border-cream/25 bg-forest-deep/45 text-cream hover:bg-cream/15"}`}
              >
                {clip.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 pb-8 lg:absolute lg:inset-x-0 lg:bottom-16 lg:pb-0"><div className="container-x"><SearchBar /></div></div>
      <p className="sr-only">Three free-stock holiday films are supplied by Pexels: {clips.map((clip) => clip.name).join(", ")}.</p>
    </section>
  );
}
