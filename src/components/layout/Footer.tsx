import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "./CurrentYear";

const columns = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Overview", href: "/services" },
      { label: "For housing societies", href: "/services/societies" },
      { label: "For developers", href: "/services/developers" },
    ],
  },
];

export function Footer() {
  const { phone, email, address } = site.contact;
  return (
    <footer className="on-deep bg-brand-deep text-cream">
      <Container className="py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Image
              src="/brand/logo.png"
              alt={site.fullName}
              width={903}
              height={201}
              className="h-10 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/75">
              {site.description}
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-display text-base font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-cream/75">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="font-display text-base font-semibold">Visit us</h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                {address || `${site.city}, ${site.region}`}
              </li>
              {phone && (
                <li className="flex items-start gap-2.5">
                  <Phone size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                  <a href={`tel:${phone}`} className="transition hover:text-brand">
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li className="flex items-start gap-2.5">
                  <EnvelopeSimple size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                  <a href={`mailto:${email}`} className="transition hover:text-brand">
                    {email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-cream/15 pt-6 text-sm text-cream/60">
          &copy; <CurrentYear /> {site.fullName}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
