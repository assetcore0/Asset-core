import { cn } from "@/lib/cn";

/** The closing line of the societies deck. */
export const headlineLines = [
  { text: "One team.", accent: false },
  { text: "Complete visibility.", accent: false },
  { text: "Better living.", accent: true },
];

export const headlineClass =
  "font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-8xl";

/** Simple version for phones and tablets: plain text, no JS. */
export function WhyHeadlineStatic() {
  return (
    <h2 className={headlineClass}>
      {headlineLines.map((line) => (
        <span key={line.text} className={cn("block", line.accent && "text-brand")}>
          {line.text}
        </span>
      ))}
    </h2>
  );
}
