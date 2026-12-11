"use client";

import { Briefcase, Buildings, DotsThreeCircle, Key } from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { AUDIENCES } from "@/lib/contact";

const icons: Record<(typeof AUDIENCES)[number], Icon> = {
  "Housing society": Buildings,
  Developer: Key,
  "Commercial or corporate": Briefcase,
  Other: DotsThreeCircle,
};
export const audienceOptions = AUDIENCES.map((label) => ({ label, icon: icons[label] }));

/** "I am a" as four large tiles. Real radio buttons underneath, so keyboard and screen readers work as before. */
export function AudienceChoice({
  value,
  error,
  onChange,
}: {
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm font-semibold">I am a</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {audienceOptions.map(({ label, icon: IconCmp }) => (
          <label key={label} className="cursor-pointer">
            <input
              type="radio"
              name="audience"
              value={label}
              checked={value === label}
              onChange={() => onChange(label)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "flex items-center gap-3 rounded-2xl border border-ink/20 bg-white px-4 py-3.5 text-sm font-semibold transition duration-200",
                "hover:border-brand-mid active:scale-[0.98]",
                "peer-checked:border-brand-deep peer-checked:bg-brand-deep peer-checked:text-cream",
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-mid",
                "[&_svg]:text-brand-text peer-checked:[&_svg]:text-brand",
              )}
            >
              <IconCmp size={24} weight="duotone" aria-hidden className="shrink-0" />
              {label}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}
