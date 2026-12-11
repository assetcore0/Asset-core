import { Check } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/cn";

export type ScopeGroup = { title: string; items: string[] };

/**
 * The checklist inside one panel. No hooks, so the plain and the animated panel share it.
 * `seen` undefined: all rows visible. `seen` boolean: rows slide in one after another once it turns true.
 */
export function ScopeItems({
  items,
  dark,
  seen,
}: {
  items: string[];
  dark: boolean;
  seen?: boolean;
}) {
  const animated = seen !== undefined;
  return (
    <ul className="mt-8">
      {items.map((item, i) => (
        <li
          key={item}
          style={animated ? { transitionDelay: `${i * 70}ms` } : undefined}
          className={cn(
            "flex items-start gap-3 border-t py-3.5",
            dark ? "border-cream/15" : "border-ink/10",
            animated && "transition duration-500 ease-out",
            animated && (seen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"),
          )}
        >
          <Check
            size={20}
            weight="bold"
            aria-hidden
            className={cn("mt-0.5 shrink-0", dark ? "text-brand" : "text-brand-text")}
          />
          <span className={dark ? "text-cream/90" : "text-ink"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function panelClass(dark: boolean) {
  return cn(
    "rounded-3xl p-7 md:p-10",
    dark ? "on-deep bg-brand-deep text-cream" : "bg-brand-tint text-ink",
  );
}
