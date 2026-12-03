import { cn } from "@/lib/cn";

/** Stacked heading + optional intro. Pass `onDeep` inside dark sections. */
export function SectionHeading({
  title,
  body,
  onDeep = false,
  className,
}: {
  title: string;
  body?: string;
  onDeep?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
      {body && (
        <p
          className={cn(
            "mt-5 max-w-[60ch] text-base leading-relaxed md:text-lg",
            onDeep ? "text-cream/80" : "text-ink-soft",
          )}
        >
          {body}
        </p>
      )}
    </div>
  );
}
