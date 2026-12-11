import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { site } from "@/data/site";

const nextSteps = [
  "You tell us about your property.",
  "We assess what it needs.",
  "We propose a management plan.",
];

function Detail({
  icon: IconCmp,
  label,
  children,
}: {
  icon: Icon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream/10 text-brand">
        <IconCmp size={22} aria-hidden />
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-cream/55">
          {label}
        </span>
        <span className="mt-0.5 block text-lg">{children}</span>
      </span>
    </li>
  );
}

/** Contact details and what happens after sending. Empty details are left out. Sticky on desktop. */
export function ContactInfo() {
  const { people, email, address } = site.contact;
  const hasDirect = Boolean(people.length || email);

  return (
    <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
      <div className="on-deep rounded-3xl bg-brand-deep p-7 text-cream md:p-8">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Where to find us</h2>
        <ul className="mt-6 space-y-5">
          <Detail icon={MapPin} label="Location">
            {address || `${site.city}, ${site.region}`}
          </Detail>
          {people.map((p) => (
            <Detail key={p.phone} icon={Phone} label={p.name}>
              <a href={`tel:${p.phone}`} className="underline-offset-4 hover:underline">
                {p.display}
              </a>
            </Detail>
          ))}
          {email && (
            <Detail icon={EnvelopeSimple} label="Email">
              <a href={`mailto:${email}`} className="break-all underline-offset-4 hover:underline">
                {email}
              </a>
            </Detail>
          )}
        </ul>
        {!hasDirect && (
          <p className="mt-6 border-t border-cream/15 pt-5 text-sm leading-relaxed text-cream/70">
            Send us a message and we will get back to you.
          </p>
        )}
      </div>

      <div className="rounded-3xl bg-brand-tint p-7 md:p-8">
        <h2 className="font-display text-2xl font-semibold tracking-tight">What happens next</h2>
        <ol className="mt-6">
          {nextSteps.map((step, i) => (
            <li
              key={step}
              className="relative flex items-center gap-4 pb-6 last:pb-0 before:absolute before:left-[17px] before:top-10 before:h-[calc(100%-2.5rem)] before:w-0.5 before:bg-brand-mid/30 last:before:hidden"
            >
              <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-brand font-display font-semibold">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
