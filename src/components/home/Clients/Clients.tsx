import Image from "next/image";
import { clients } from "@/data/clients";
import { Section } from "@/components/ui/Section";

/** "Trusted by" logo strip. Renders nothing until logos are added in src/data/clients.ts. */
export function Clients() {
  if (clients.length === 0) return null;
  return (
    <Section tone="tint" className="!py-12 md:!py-16">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        Trusted by
      </p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
        {clients.map((c) => (
          <li key={c.name}>
            <Image
              src={c.logo}
              alt={c.name}
              width={c.width}
              height={c.height}
              unoptimized={c.logo.endsWith(".svg")}
              className="h-12 w-auto object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:h-14"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
