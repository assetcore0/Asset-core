import { ArrowRight, CheckCircle } from "@phosphor-icons/react/ssr";
import type { ProblemPair } from "@/data/home";
import { cn } from "@/lib/cn";

/**
 * One problem and its answer. No hooks, so the simple and the animated version share it.
 * `seen` undefined: static, everything visible (phones and tablets).
 * `seen` boolean: animated, the problem is struck out and the answer slides in once seen is true.
 */
export function ProblemRow({
  item,
  index,
  seen,
}: {
  item: ProblemPair;
  index: number;
  seen?: boolean;
}) {
  const animated = seen !== undefined;
  const on = !animated || seen;

  return (
    <div className="grid gap-5 border-t border-ink/15 py-8 lg:grid-cols-[3rem_1fr_3rem_1fr] lg:items-center lg:gap-6 lg:py-10">
      <span className="font-display text-sm font-semibold tabular-nums tracking-[0.2em] text-brand-text">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <h3
          className={cn(
            "font-display text-2xl font-semibold tracking-tight md:text-3xl",
            animated &&
              "line-through decoration-2 transition-[color,text-decoration-color] duration-700",
            animated && (on ? "text-ink/45 decoration-ink/40" : "decoration-transparent"),
          )}
        >
          {item.title}
        </h3>
        <p className="mt-2 max-w-[42ch] leading-relaxed text-ink-soft">{item.body}</p>
      </div>

      <ArrowRight
        size={28}
        weight="bold"
        aria-hidden
        className={cn(
          "hidden text-brand-text lg:block lg:justify-self-center",
          animated && "transition-opacity duration-500 delay-300",
          animated && (on ? "opacity-100" : "opacity-0"),
        )}
      />

      <div
        className={cn(
          "rounded-2xl bg-brand-tint p-5 md:p-6",
          animated && "transition duration-700 delay-300",
          animated && (on ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"),
        )}
      >
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-text">
          <CheckCircle size={16} weight="fill" aria-hidden />
          How we handle it
        </p>
        <p className="mt-3 font-display text-lg font-semibold tracking-tight">
          {item.answer.title}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.answer.body}</p>
      </div>
    </div>
  );
}
