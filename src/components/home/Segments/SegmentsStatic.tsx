import Image from "@/components/ui/Image";
import { GraduationCap } from "@phosphor-icons/react/ssr";
import { segments } from "@/data/segments";
import { cn } from "@/lib/cn";

/** Simple version for phones and tablets: photo cards, no JS. */
export function SegmentsStatic() {
  return (
    <ol className="mt-10 grid gap-5 sm:grid-cols-2">
      {segments.map((seg, i) => (
        <li
          key={seg.title}
          className={cn(
            "overflow-hidden rounded-3xl bg-brand-tint",
            i === segments.length - 1 && "sm:col-span-2",
          )}
        >
          <div className="relative aspect-[16/10] bg-brand-deep sm:aspect-[16/9]">
            {seg.image ? (
              <Image
                src={seg.image}
                alt=""
                fill
                fetchPriority="high"
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <GraduationCap
                size={64}
                weight="light"
                aria-hidden
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-brand"
              />
            )}
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold tabular-nums tracking-[0.2em] text-brand-text">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">{seg.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{seg.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
