import type { Metadata } from "next";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to the ${site.name} team about managing your property in ${site.city}.`,
};

const nextSteps = [
  "You tell us about your property.",
  "We assess what it needs.",
  "We propose a management plan.",
];

export default function ContactPage() {
  const { phone, email, address } = site.contact;
  return (
    <>
      <section className="on-deep bg-brand-deep text-cream">
        <Container className="py-14 md:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">
            Talk to the Asset Core team.
          </h1>
          <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-cream/80 md:text-lg">
            Tell us about your property and we will get back to you.
          </p>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <ContactForm />

          <aside className="space-y-10">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                Where to find us
              </h2>
              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={22} className="mt-0.5 shrink-0 text-brand-mid" aria-hidden />
                  <span>{address || `${site.city}, ${site.region}`}</span>
                </li>
                {phone && (
                  <li className="flex items-start gap-3">
                    <Phone size={22} className="mt-0.5 shrink-0 text-brand-mid" aria-hidden />
                    <a href={`tel:${phone}`} className="underline-offset-4 hover:underline">
                      {phone}
                    </a>
                  </li>
                )}
                {email && (
                  <li className="flex items-start gap-3">
                    <EnvelopeSimple size={22} className="mt-0.5 shrink-0 text-brand-mid" aria-hidden />
                    <a href={`mailto:${email}`} className="underline-offset-4 hover:underline">
                      {email}
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                What happens next
              </h2>
              <ol className="mt-5 space-y-4">
                {nextSteps.map((s, i) => (
                  <li key={s} className="flex items-center gap-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-display font-semibold">
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
