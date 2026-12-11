import { Check } from "@phosphor-icons/react/ssr";
import { developerExecution } from "@/data/developers";
import { cn } from "@/lib/cn";

export const readinessTotal = developerExecution.length;

/**
 * The inside of the readiness card. No hooks, so the still card and the ticking card share it.
 * `done` is how many of the items are ticked.
 */
export function ReadinessItems({ done }: { done: number }) {
  const percent = Math.round((done / readinessTotal) * 100);
  return (
    <>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand-text">
            Possession readiness
          </p>
          <p className="font-display text-lg font-semibold">Before day one</p>
        </div>
        <p className="font-display text-4xl font-semibold tabular-nums text-brand-deep">
          {percent}
          <span className="text-xl">%</span>
        </p>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-ink/10">
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="mt-5 divide-y divide-line">
        {developerExecution.map((item, i) => {
          const ticked = i < done;
          return (
            <li key={item} className="flex items-center gap-3 py-2.5">
              <span
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full border-2 transition duration-300",
                  ticked ? "border-brand-mid bg-brand-mid text-cream" : "border-ink/20 text-transparent",
                )}
              >
                <Check size={14} weight="bold" aria-hidden />
              </span>
              <span
                className={cn(
                  "text-sm leading-snug transition-colors duration-300",
                  ticked ? "text-ink" : "text-ink-soft/60",
                )}
              >
                {item}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-[0.7rem] text-ink-soft/70">Sample view for illustration</p>
    </>
  );
}

export const readinessCardClass =
  "w-full max-w-md rounded-2xl border border-line bg-cream p-6 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)]";
