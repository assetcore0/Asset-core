import { Check } from "@phosphor-icons/react/ssr";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Group = { title: string; items: string[] };

/** Two checklists side by side: admin and facility management. */
export function ManageColumns({
  title = "End to end. Nothing left unmanaged.",
  groups,
}: {
  title?: string;
  groups: [Group, Group];
}) {
  return (
    <Section>
      <SectionHeading title={title} />
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {groups.map((group, gi) => (
          <div
            key={group.title}
            className={
              gi === 0
                ? "rounded-3xl bg-cream-deep p-7 md:p-10"
                : "on-deep rounded-3xl bg-brand-deep p-7 text-cream md:p-10"
            }
          >
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              {group.title}
            </h3>
            <ul className="mt-6 space-y-3.5">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check
                    size={20}
                    weight="bold"
                    aria-hidden
                    className={
                      gi === 0 ? "mt-0.5 shrink-0 text-brand-mid" : "mt-0.5 shrink-0 text-brand"
                    }
                  />
                  <span className={gi === 0 ? "text-ink-soft" : "text-cream/85"}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
