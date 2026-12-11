import { site } from "@/data/site";

/** Date the content last changed in a meaningful way. Update when page copy changes. */
export const lastModified = "2026-12-12";

/** Every public page. Sitemap, llms.txt and breadcrumbs all read from here. */
export const pages = [
  { path: "/", name: "Home", priority: 1, summary: "Who Asset Core serves and what we manage." },
  {
    path: "/about",
    name: "About",
    priority: 0.7,
    summary: "Our approach, working principles and what a day with Asset Core looks like.",
  },
  {
    path: "/services",
    name: "Services",
    priority: 0.8,
    summary: "Admin and facility management scope, and how the two services compare.",
  },
  {
    path: "/services/societies",
    name: "For housing societies",
    priority: 0.8,
    summary: "Ongoing property management with one dedicated property manager.",
  },
  {
    path: "/services/developers",
    name: "For developers",
    priority: 0.8,
    summary: "Pre-possession operational readiness and a documented handover.",
  },
  {
    path: "/contact",
    name: "Contact",
    priority: 0.6,
    summary: "Enquiry form, phone numbers and location.",
  },
] as const;

export const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** BreadcrumbList for a path, built from `pages`. */
export function breadcrumbs(path: string) {
  const trail = pages.filter((p) => p.path === "/" || path.startsWith(p.path));
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      item: abs(p.path),
    })),
  };
}

/** Service schema for the two service pages. */
export function servicePage(path: string, meta: { title?: unknown; description?: unknown }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: String(meta.title),
    description: String(meta.description),
    url: abs(path),
    serviceType: "Property management",
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "City", name: site.city },
  };
}
