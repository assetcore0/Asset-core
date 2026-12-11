import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { audiences } from "@/data/audience";
import { compareRows } from "@/data/services";

const [societies, developers] = audiences;

function GoLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 font-semibold text-brand-deep transition hover:text-brand-text"
    >
      {children}
      <ArrowRight
        size={18}
        weight="bold"
        aria-hidden
        className="transition duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}

/** Side-by-side table from 768px. On phones each row becomes a small stacked card. */
export function Compare() {
  return (
    <Section tone="tint">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        Which one is for you?
      </p>
      <SectionHeading title="Two services, one standard." />

      {/* Tablet and desktop: a real table. */}
      <div className="mt-12 hidden overflow-hidden rounded-3xl bg-cream md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Housing society services compared with developer services</caption>
          <thead>
            <tr className="bg-brand-deep text-cream">
              <th scope="col" className="w-[18%] p-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                <span className="sr-only">Topic</span>
              </th>
              <th scope="col" className="p-6 font-display text-xl font-semibold">
                {societies.label}
              </th>
              <th scope="col" className="p-6 font-display text-xl font-semibold">
                {developers.label}
              </th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map((row) => (
              <tr key={row.label} className="border-t border-line align-top">
                <th scope="row" className="p-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand-text">
                  {row.label}
                </th>
                <td className="p-6 leading-relaxed text-ink">{row.societies}</td>
                <td className="p-6 leading-relaxed text-ink">{row.developers}</td>
              </tr>
            ))}
            <tr className="border-t border-line">
              <td className="p-6" />
              <td className="p-6">
                <GoLink href={societies.href}>{societies.cta}</GoLink>
              </td>
              <td className="p-6">
                <GoLink href={developers.href}>{developers.cta}</GoLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Phones: one card per service, the same rows inside. */}
      <div className="mt-10 space-y-5 md:hidden">
        {[
          { audience: societies, key: "societies" as const },
          { audience: developers, key: "developers" as const },
        ].map(({ audience, key }) => (
          <article key={audience.id} className="rounded-3xl bg-cream p-6">
            <h3 className="font-display text-2xl font-semibold tracking-tight">{audience.label}</h3>
            <dl className="mt-5 space-y-4">
              {compareRows.map((row) => (
                <div key={row.label} className="border-t border-line pt-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-text">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-ink">{row[key]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 border-t border-line pt-5">
              <GoLink href={audience.href}>{audience.cta}</GoLink>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
