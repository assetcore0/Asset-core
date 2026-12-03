import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const offerings = [
  {
    title: "For housing societies",
    body: "Ongoing management so your committee can focus on the community, not the paperwork.",
    href: "/services/societies",
    cta: "Society services",
    image: "/images/community.jpg",
    alt: "Residents enjoying a well-managed community lawn",
  },
  {
    title: "For developers",
    body: "Pre-possession readiness and a clean handover, so residents move into a building that works.",
    href: "/services/developers",
    cta: "Developer services",
    image: "/images/hero-towers.jpg",
    alt: "New residential towers ready for possession",
  },
];

/** The main fork: two large photo cards, one per audience. */
export function AudienceSplit({
  title = "How can we help you?",
}: {
  title?: string;
}) {
  return (
    <Section tone="tint">
      <SectionHeading title={title} />
      <ul className="mt-12 grid gap-5 lg:grid-cols-2">
        {offerings.map((o, i) => (
          <li key={o.href}>
            <Reveal delay={i * 0.1} className="h-full">
              <Link
                href={o.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-cream transition hover:shadow-[0_20px_50px_-20px_rgba(1,47,34,0.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={o.image}
                    alt={o.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {o.title}
                  </h3>
                  <p className="mt-3 max-w-[44ch] leading-relaxed text-ink-soft">
                    {o.body}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-deep">
                    {o.cta}
                    <ArrowRight
                      size={18}
                      weight="bold"
                      aria-hidden
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
