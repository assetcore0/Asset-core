import Image from "next/image";
import { GraduationCap } from "@phosphor-icons/react/ssr";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { segments } from "@/data/segments";
import { cn } from "@/lib/cn";

/** Five segments in a bento grid: four photo tiles and one solid tile. */
export function SegmentsBento({
  title = "Every property deserves professional management.",
  body = "From housing societies to hospitals, one accountable team keeps daily operations on track.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <Section>
      <SectionHeading title={title} body={body} />
      <ul className="mt-12 grid gap-4 md:grid-cols-6">
        {segments.map((seg, i) => (
          <li key={seg.title} className={cn(seg.span, "min-h-64")}>
            <Reveal delay={(i % 3) * 0.07} className="h-full">
              <article
                className={cn(
                  "on-deep relative flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-3xl p-6 text-cream md:p-7",
                  !seg.image && "bg-brand-deep",
                )}
              >
                {seg.image ? (
                  <>
                    <Image
                      src={seg.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/60 to-transparent"
                    />
                  </>
                ) : (
                  <GraduationCap
                    size={72}
                    weight="light"
                    aria-hidden
                    className="absolute right-6 top-6 text-brand"
                  />
                )}
                <div className="relative">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {seg.title}
                  </h3>
                  <p className="mt-1.5 max-w-[34ch] text-sm leading-relaxed text-cream/85">
                    {seg.body}
                  </p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
