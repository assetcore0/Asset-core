import { CheckCircle, Clock } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/cn";

type Status = "done" | "live" | "next";

/** One day on site, taken from "A day with Asset Core". Illustrative, not live data. */
const rows: { time: string; label: string; status: Status }[] = [
  { time: "8:30", label: "Morning briefing and staff attendance", status: "done" },
  { time: "10:00", label: "Common area inspection", status: "done" },
  { time: "11:30", label: "Vendor coordination: lift AMC visit", status: "live" },
  { time: "2:00", label: "Resident requests resolved", status: "next" },
  { time: "6:00", label: "Daily report to committee", status: "next" },
];

function StatusIcon({ status }: { status: Status }) {
  if (status === "done") {
    return <CheckCircle size={20} weight="fill" className="text-brand-text" aria-hidden />;
  }
  if (status === "live") {
    return (
      <span className="relative flex size-5 items-center justify-center" aria-hidden>
        <span className="absolute size-3 animate-ping rounded-full bg-brand/60 motion-reduce:hidden" />
        <span className="relative size-2.5 rounded-full bg-brand" />
      </span>
    );
  }
  return <Clock size={20} className="text-ink-soft/50" aria-hidden />;
}

/** Static dashboard card. Shared by the mobile version and the animated desktop version. */
export function HeroMockCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "w-full max-w-sm rounded-2xl border border-line bg-cream p-5 text-ink shadow-[0_24px_60px_-20px_rgba(1,47,34,0.55)]",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand-text">
            Today on site
          </p>
          <p className="font-display text-lg font-semibold">Property manager&rsquo;s day</p>
        </div>
        <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold text-brand-deep">
          On track
        </span>
      </div>

      <ul className="mt-4 divide-y divide-line">
        {rows.map((row) => (
          <li key={row.time} className="flex items-center gap-3 py-2.5">
            <StatusIcon status={row.status} />
            <span
              className={cn(
                "flex-1 text-sm leading-snug",
                row.status === "next" ? "text-ink-soft" : "text-ink",
              )}
            >
              {row.label}
            </span>
            <span className="text-xs tabular-nums text-ink-soft">{row.time}</span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[0.7rem] text-ink-soft/70">Sample view for illustration</p>
    </div>
  );
}
