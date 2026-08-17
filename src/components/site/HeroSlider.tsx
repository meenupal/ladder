import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/catalog";
import { cn } from "@/lib/utils";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback((next: number) => {
    setIndex(((next % heroSlides.length) + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 6000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  return (
    <section
      className="relative isolate overflow-hidden bg-charcoal"
      aria-roledescription="carousel"
      aria-label="Mizu Ladder highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Fixed 12:5 (1920x800) ratio matches the source banners exactly, so
          the image is never cropped or stretched at any viewport width. */}
      <div className="relative aspect-[12/5] max-h-[80vh] w-full overflow-hidden">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.image}
            className={cn(
              "absolute inset-0 transition-all duration-700 ease-out",
              i === index ? "scale-100 opacity-100" : "pointer-events-none scale-105 opacity-0",
            )}
            style={{ backgroundColor: slide.bg }}
            aria-hidden={i !== index}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              width={1920}
              height={800}
              {...(i === 0 ? {} : { loading: "lazy" as const })}
              className="size-full object-contain sm:object-cover"
            />
          </div>
        ))}

        {/* Nav arrows on the image, corners only — never over the text. */}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/30 bg-black/25 p-2 text-white backdrop-blur-sm transition hover:bg-black/45 sm:flex sm:items-center sm:justify-center"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/30 bg-black/25 p-2 text-white backdrop-blur-sm transition hover:bg-black/45 sm:flex sm:items-center sm:justify-center"
        >
          <ChevronRight className="size-5" />
        </button>

        {/* Minimal pagination dots, small and overlaid low-contrast on the
            image itself — no separate control bar beneath the hero. */}
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2 sm:bottom-4">
          {heroSlides.map((s, i) => (
            <button
              key={s.image}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "h-1.5 rounded-full border border-black/10 transition-all",
                i === index ? "w-7 bg-primary" : "w-2.5 bg-white/70 hover:bg-white",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
