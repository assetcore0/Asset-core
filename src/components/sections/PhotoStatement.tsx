import Image from "next/image";
import { Container } from "@/components/ui/Container";

/** Full-width photo band with one large statement over a green scrim. */
export function PhotoStatement({
  statement,
  image,
}: {
  statement: string;
  image: { src: string; alt: string };
}) {
  return (
    <section className="on-deep relative isolate overflow-hidden bg-brand-deep text-cream">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-brand-deep/80" />
      <Container className="py-20 md:py-32">
        <p className="max-w-3xl font-display text-3xl font-semibold leading-[1.15] tracking-tight text-balance md:text-5xl">
          {statement}
        </p>
      </Container>
    </section>
  );
}
