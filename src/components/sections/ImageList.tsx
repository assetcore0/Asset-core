import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Photo on one side, numbered list on the other. */
export function ImageList({
  title,
  body,
  items,
  image,
}: {
  title: string;
  body?: string;
  items: string[];
  image: { src: string; alt: string };
}) {
  return (
    <Section tone="tint">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <SectionHeading title={title} body={body} />
          <ol className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
            {items.map((item, i) => (
              <li key={item} className="flex gap-4 py-4">
                <span className="font-display text-sm font-semibold text-brand-mid">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
