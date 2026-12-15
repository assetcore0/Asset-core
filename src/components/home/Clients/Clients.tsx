import { clients } from "@/data/clients";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ClientsGrid } from "./ClientsGrid";

/** "Our clients" showcase grid. Renders nothing until logos are added in src/data/clients.ts. */
export function Clients() {
  if (clients.length === 0) return null;

  return (
    <Section tone="tint" id="clients">
      <Reveal>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
          Our clients
        </p>
        <SectionHeading
          title="Trusted by leading developers and brands."
          body="Partnering across residential townships, commercial destinations, corporate offices and hospitality spaces."
        />
      </Reveal>
      <ClientsGrid clients={clients} />
    </Section>
  );
}
