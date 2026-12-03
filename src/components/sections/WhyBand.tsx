import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { whyPoints } from "@/data/why";

/** Dark band: the promise on the left, five numbered reasons on the right. */
export function WhyBand() {
  return (
    <Section tone="deep">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            One team.
            <br />
            Full accountability.
            <br />
            <span className="text-brand">Zero gaps.</span>
          </h2>
        </div>
        <ol>
          {whyPoints.map((p, i) => (
            <li key={p.title}>
              <Reveal
                delay={i * 0.05}
                className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-cream/15 py-6"
              >
                <span className="font-display text-sm font-semibold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 max-w-[52ch] leading-relaxed text-cream/75">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
