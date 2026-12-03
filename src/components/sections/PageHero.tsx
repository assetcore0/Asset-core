import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

type Cta = { label: string; href: string };

/** Deep-green hero. Text left, photo right. Omit `image` for a text-only hero. */
export function PageHero({
  title,
  subtitle,
  primary,
  secondary,
  image,
}: {
  title: string;
  subtitle: string;
  primary: Cta;
  secondary?: Cta;
  image?: { src: string; alt: string };
}) {
  return (
    <section className="on-deep relative overflow-hidden bg-brand-deep text-cream">
      <Container
        className={
          image
            ? "grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
            : "py-14 md:py-20"
        }
      >
        <div className={image ? "" : "max-w-3xl"}>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-cream/80 md:text-lg">
            {subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={primary.href} size="lg" arrow>
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} size="lg" variant="outline-light">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>

        {image && (
          <div className="relative">
            <div
              aria-hidden
              className="absolute -right-6 -top-6 size-40 rounded-full bg-brand md:size-56"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[5/4]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
