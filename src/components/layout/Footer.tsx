import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr";
import { navItems } from "@/data/nav";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "./CurrentYear";
import { BackToTop } from "./footer/BackToTop";

const services = navItems.find((i) => i.children);
const columns = [
  {
    title: "Company",
    links: navItems.filter((i) => !i.children).map(({ label, href }) => ({ label, href })),
  },
  {
    title: "Services",
    links: [
      { label: "Overview", href: services?.href ?? "/services" },
      ...(services?.children ?? []).map(({ label, href }) => ({ label, href })),
    ],
  },
];

/** Link with an underline that slides in on hover. Generous tap area on phones. */
const linkClass =
  "relative inline-block py-1.5 text-cream/70 transition-colors hover:text-cream after:absolute after:bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100";

export function Footer() {
  const { people, email, address } = site.contact;
  return (
    <footer className="on-deep relative overflow-hidden rounded-t-[2rem] bg-brand-deep text-cream md:rounded-t-[3rem]">
      <Container className="pt-14 md:pt-20">
        {/* 2 columns on phones, 3 on tablets, 4 on desktop. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 md:gap-x-10 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Image
              src="/brand/logo-horizontal.svg"
              unoptimized
              loading="eager"
              fetchPriority="high"
              alt={site.fullName}
              width={1800}
              height={400}
              className="h-10 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              {site.description}
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {col.title}
              </h3>
              <ul className="mt-4 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Visit us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/70">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                {address || `${site.city}, ${site.region}`}
              </li>
              {people.map((p) => (
                <li key={p.phone} className="flex items-start gap-2.5">
                  <Phone size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                  <span>
                    {p.name}
                    <br />
                    <a href={`tel:${p.phone}`} className="text-cream transition hover:text-brand">
                      {p.display}
                    </a>
                  </span>
                </li>
              ))}
              {email && (
                <li className="flex items-start gap-2.5">
                  <EnvelopeSimple size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                  <a href={`mailto:${email}`} className="transition hover:text-cream">
                    {email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-cream/15 pt-6 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CurrentYear /> {site.fullName}. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </Container>

      {/* Oversized wordmark, faded and cut off by the bottom edge. */}
      <div
        aria-hidden
        className="pointer-events-none -mb-[0.1em] mt-6 select-none whitespace-nowrap bg-gradient-to-b from-cream/25 to-transparent bg-clip-text text-center font-display text-[clamp(3.25rem,15.5vw,15rem)] font-semibold uppercase leading-[0.85] tracking-[0.06em] text-transparent md:mt-10"
      >
        Asset Core
      </div>
    </footer>
  );
}
