import { cn } from "@/lib/cn";
import { Container } from "./Container";

type Tone = "cream" | "tint" | "deep";

const tones: Record<Tone, string> = {
  cream: "bg-cream text-ink",
  tint: "bg-brand-tint text-ink",
  deep: "on-deep bg-brand-deep text-cream",
};

export function Section({
  tone = "cream",
  id,
  className,
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-16 md:py-24", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}
