"use client";

import { useState } from "react";
import Image from "@/components/ui/Image";
import { ArrowUpRight, GraduationCap } from "@phosphor-icons/react/ssr";
import { segments } from "@/data/segments";
import { cn } from "@/lib/cn";

/** Desktop version: big numbered rows on the left, a sticky photo on the right that follows the active row. */
export default function SegmentsInteractive() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-14 grid grid-cols-[1.1fr_0.9fr] items-start gap-16">
      <ol className="border-b border-line">
        {segments.map((seg, i) => {
          const on = active === i;
          return (
            <li key={seg.title} className="border-t border-line">
              <h3>
                <button
                  type="button"
                  aria-current={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="flex w-full items-baseline gap-6 py-6 text-left"
                >
                  <span className="w-8 shrink-0 font-display text-sm font-semibold tabular-nums text-brand-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-display text-4xl font-semibold tracking-tight transition-colors duration-300",
                      on ? "text-ink" : "text-ink/30",
                    )}
                  >
                    {seg.title}
                  </span>
                  <ArrowUpRight
                    size={28}
                    weight="bold"
                    aria-hidden
                    className={cn(
                      "ml-auto self-center text-brand-text transition duration-300",
                      on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                    )}
                  />
                </button>
              </h3>
              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                  on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[44ch] pb-7 pl-14 text-base leading-relaxed text-ink-soft">
                    {seg.body}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        aria-hidden
        className="sticky top-28 aspect-[4/5] overflow-hidden rounded-3xl bg-brand-deep"
      >
        {segments.map((seg, i) => (
          <div
            key={seg.title}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              active === i ? "opacity-100" : "opacity-0",
            )}
          >
            {seg.image ? (
              <Image
                src={seg.image}
                alt=""
                fill
                fetchPriority="high"
                sizes="40vw"
                className={cn(
                  "object-cover transition-transform duration-[1400ms] ease-out",
                  active === i ? "scale-100" : "scale-110",
                )}
              />
            ) : (
              <GraduationCap
                size={120}
                weight="light"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-brand"
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent" />
        <p className="absolute bottom-6 left-6 font-display text-sm font-semibold tracking-[0.2em] text-cream">
          {String(active + 1).padStart(2, "0")} / {String(segments.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
