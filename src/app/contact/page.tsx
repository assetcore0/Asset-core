import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to the ${site.name} team about managing your property in ${site.city}.`,
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="py-12 md:py-20">
        {/* On phones the form comes first, then the details. */}
        <Container className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <ContactForm />
          <ContactInfo />
        </Container>
      </section>
    </>
  );
}
