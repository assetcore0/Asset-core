import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, servicePage } from "@/lib/seo";
import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Process } from "@/components/services/Process/Process";
import { Scope } from "@/components/services/Scope/Scope";
import { Day } from "@/components/societies/Day/Day";
import { SocietiesHero } from "@/components/societies/Hero/SocietiesHero";
import { Support } from "@/components/societies/Support/Support";
import { societyManage, societyProcess } from "@/data/societies";

export const metadata: Metadata = {
  alternates: { canonical: "/services/societies" },
  openGraph: { url: "/services/societies", images: ["/opengraph-image.jpg"] },
  title: "Property management for housing societies",
  description:
    "A dedicated property manager for facilities, vendors and administration in housing societies.",
};

export default function SocietiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs("/services/societies")} />
      <JsonLd data={servicePage("/services/societies", metadata)} />
      <SocietiesHero />
      <Support />
      <Day />
      <Scope
        groups={societyManage}
        body="Administration and facilities for your society, handled by one team."
      />
      <Process title="A process built around your community." steps={societyProcess} />
      <CtaBanner
        title="Give your committee its time back."
        body="Tell us about your society and we will propose a management plan."
      />
    </>
  );
}
