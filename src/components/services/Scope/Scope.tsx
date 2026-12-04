import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesManage } from "@/data/services";
import { ScopePanel } from "./ScopePanel";

export function Scope() {
  return (
    <Section>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-mid">
        What we manage
      </p>
      <SectionHeading
        title="End to end. Nothing left unmanaged."
        body="The same two areas sit under both services: administration and facilities."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
        {servicesManage.map((group, i) => (
          <ScopePanel key={group.title} group={group} dark={i === 1} />
        ))}
      </div>
    </Section>
  );
}
