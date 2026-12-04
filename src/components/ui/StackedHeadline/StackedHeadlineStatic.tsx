import { cn } from "@/lib/cn";

export type HeadlineLine = { text: string; accent?: boolean };

/** Simple version for phones and tablets: plain stacked lines, no JS. */
export function StackedHeadlineStatic({
  lines,
  className,
  as: Tag = "h2",
}: {
  lines: HeadlineLine[];
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Tag className={className}>
      {lines.map((line) => (
        <span key={line.text} className={cn("block", line.accent && "text-brand")}>
          {line.text}
        </span>
      ))}
    </Tag>
  );
}
