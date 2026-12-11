import { segments } from "@/data/segments";
import { societyManage } from "@/data/societies";
import { developerManage } from "@/data/developers";
import { principles } from "@/data/about";
import { site } from "@/data/site";
import { abs, pages } from "@/lib/seo";

/**
 * llms.txt: a plain Markdown summary of the site for AI assistants and answer engines.
 * It is built from the same data as the pages, so it never drifts out of date.
 */
export function GET() {
  const people = site.contact.people.map((p) => `${p.name}: ${p.display}`).join("; ");
  const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");

  const body = `# ${site.fullName}

> ${site.description} Based in ${site.city}, ${site.region}, India. Tagline: "${site.tagline}".

${site.name} is a property management company. It provides one accountable property manager per site, structured daily and monthly reporting, and scheduled (not reactive) maintenance.

## Who we serve

${segments.map((s) => `- ${s.title}: ${s.body}`).join("\n")}

## Services

### For housing societies (ongoing management)
${abs("/services/societies")}

${societyManage.map((g) => `${g.title}:\n${list(g.items)}`).join("\n\n")}

### For developers (pre-possession readiness and handover)
${abs("/services/developers")}

${developerManage.map((g) => `${g.title}:\n${list(g.items)}`).join("\n\n")}

## How we work

${principles.map((p) => `- ${p.title}: ${p.body}`).join("\n")}

## Contact

- Location: ${site.city}, ${site.region}, India
- Phone: ${people}
- Enquiry form: ${abs("/contact")}

## Pages

${pages.map((p) => `- [${p.name}](${abs(p.path)}): ${p.summary}`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
