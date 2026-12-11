import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesManage } from "@/data/services";
import { ScopePanel } from "./ScopePanel";
import type { ScopeGroup } from "./ScopeItems";

/** Admin and facility checklists. Defaults to the shared scope; the society and developer pages pass their own. */
export function Scope({
  groups = servicesManage,
  body = "The same two areas sit under both services: administration and facilities.",
}: {
  groups?: readonly [ScopeGroup, ScopeGroup];
  body?: string;
}) {
  return (
    <Section>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        What we manage
      </p>
      <SectionHeading
        title="End to end. Nothing left unmanaged."
        body={body}
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
        {groups.map((group, i) => (
          <ScopePanel key={group.title} group={group} dark={i === 1} />
        ))}
      </div>
    </Section>
  );
}
