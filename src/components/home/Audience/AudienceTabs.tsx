"use client";

import { useId, useState } from "react";
import Image from "@/components/ui/Image";
import { CheckCircle } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/Button";
import { audiences } from "@/data/audience";
import { cn } from "@/lib/cn";

/**
 * Toggle between the two audiences. Both panels sit in the same grid cell, so the section keeps
 * one height and nothing jumps. The switch is a CSS fade, light enough for every screen size.
 */
export function AudienceTabs() {
  const [active, setActive] = useState(0);
  const uid = useId();

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    setActive((i) => (i + step + audiences.length) % audiences.length);
  }

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Choose who you are"
        onKeyDown={onKeyDown}
        className="mx-auto flex w-fit rounded-full bg-cream/10 p-1.5"
      >
        {audiences.map((a, i) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            id={`${uid}-tab-${a.id}`}
            aria-selected={active === i}
            aria-controls={`${uid}-panel-${a.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 sm:px-8 sm:text-base",
              active === i ? "bg-brand text-ink" : "text-cream/75 hover:text-cream",
            )}
          >
            {a.label}
          </button>
        ))}
      </div>

      <div className="mt-12 grid">
        {audiences.map((a, i) => {
          const on = active === i;
          return (
            <div
              key={a.id}
              role="tabpanel"
              id={`${uid}-panel-${a.id}`}
              aria-labelledby={`${uid}-tab-${a.id}`}
              inert={!on}
              className={cn(
                "col-start-1 row-start-1 grid items-center gap-10 transition-[opacity,transform] duration-500 ease-out lg:grid-cols-[1.2fr_0.8fr] lg:gap-14",
                on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
              )}
            >
              <div>
                <h3 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">
                  {a.tagline}
                </h3>
                <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-cream/80 md:text-lg">
                  {a.body}
                </p>
                <ul className="mt-8 grid gap-x-6 gap-y-3 border-t border-cream/15 pt-8 sm:grid-cols-2">
                  {a.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-snug text-cream/90">
                      <CheckCircle
                        size={18}
                        weight="fill"
                        aria-hidden
                        className="mt-px shrink-0 text-brand"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-9">
                  <Button href={a.href} size="lg" arrow>
                    {a.cta}
                  </Button>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src={a.image}
                  alt={a.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 480px, 100vw"
                  quality={90}
                  className={cn(
                    "object-cover transition-transform duration-[1400ms] ease-out",
                    on ? "scale-100" : "scale-105",
                  )}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
