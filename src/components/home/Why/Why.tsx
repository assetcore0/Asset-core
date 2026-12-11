import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { WhyHeadline } from "./WhyHeadline";

/** Closing lines from the two decks. */
const promises = [
  {
    label: "For societies",
    text: "Your society deserves more than maintenance. It deserves structured management, transparent operations and a partner that keeps everything running smoothly.",
  },
  {
    label: "For developers",
    text: "Your project took years to build. We make sure it takes one day to hand over, right.",
  },
];

export function Why() {
  return (
    <Section tone="deep" className="relative overflow-hidden">
      {/* The logo's three bars, large and faint. Left out on small screens. */}
      <Image
        src="/brand/logo-mark.svg"
        unoptimized
        loading="eager"
        fetchPriority="high"
        alt=""
        width={1600}
        height={1614}
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -right-10 hidden w-[28rem] opacity-[0.07] lg:block"
      />

      <div className="relative">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
          Why Asset Core
        </p>
        <WhyHeadline />

        <div className="mt-14 grid gap-10 border-t border-cream/15 pt-10 md:grid-cols-2 md:gap-0 lg:mt-20">
          {promises.map((p, i) => (
            <figure key={p.label} className={i === 1 ? "md:border-l md:border-cream/15 md:pl-12" : "md:pr-12"}>
              <figcaption className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {p.label}
              </figcaption>
              <blockquote className="mt-4 max-w-[40ch] font-display text-xl leading-snug text-cream/90 md:text-2xl">
                {p.text}
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
