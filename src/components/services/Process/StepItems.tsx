import { cn } from "@/lib/cn";

export type Step = { title: string; body: string };

/**
 * The steps. No hooks, so the plain and the animated stepper share it.
 * `seen` undefined: static. `seen` boolean: the nodes and text pop in one after another once it turns true.
 * Phones and tablets: a vertical list with a line on the left. From 1024px: four columns on a horizontal line.
 */
export function StepItems({ steps, seen }: { steps: Step[]; seen?: boolean }) {
  const animated = seen !== undefined;
  return (
    <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
      {steps.map((step, i) => (
        <li
          key={step.title}
          style={animated ? { transitionDelay: `${300 + i * 180}ms` } : undefined}
          className={cn(
            "relative pl-14 lg:pl-0 lg:pt-16",
            animated && "transition duration-700 ease-out",
            animated && (seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"),
          )}
        >
          <span className="absolute left-0 top-0 grid size-11 place-items-center rounded-full border-2 border-brand-mid bg-cream font-display text-sm font-semibold tabular-nums text-brand-deep">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
            {step.title}
          </h3>
          <p className="mt-2 max-w-[34ch] leading-relaxed text-ink-soft">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Track behind the nodes: vertical on small screens, horizontal from 1024px. It ends on the fourth node. */
export const stepTrackClass =
  "absolute bottom-6 left-[21px] top-6 w-0.5 rounded-full bg-ink/15 lg:bottom-auto lg:left-6 lg:right-[calc(25%-46px)] lg:top-[21px] lg:h-0.5 lg:w-auto";
