"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/Image";
import { heroSlides } from "@/data/about";
import { cn } from "@/lib/cn";

/** Desktop-only: four photos crossfade every few seconds, each drifting in a slow zoom. */
export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % heroSlides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 -z-10 bg-brand-deep">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.src}
          className={cn(
            "absolute inset-0 transition-opacity duration-[2000ms] ease-in-out",
            current === i ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={slide.src}
            alt=""
            fill
            fetchPriority="high"
            sizes="100vw"
            className="animate-about-zoom object-cover"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/95 via-brand-deep/75 to-brand-deep/45" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-deep to-transparent" />
    </div>
  );
}
