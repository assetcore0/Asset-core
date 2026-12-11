import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import { Compare } from "@/components/services/Compare/Compare";
import { ServicesHero } from "@/components/services/Hero/ServicesHero";
import { Scope } from "@/components/services/Scope/Scope";
import { CtaBanner } from "@/components/sections/CtaBanner";

const title = "Services";
const description = "Facility and administrative management for housing societies and developers in Pune.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/services", title, description),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs("/services")} />
      <ServicesHero />
      <Scope />
      <Compare />
      <CtaBanner />
    </>
  );
}
