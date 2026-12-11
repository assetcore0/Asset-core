import type { Metadata, Viewport } from "next";
import { Manrope, Urbanist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Preloader } from "@/components/layout/Preloader";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import { abs, ogImage } from "@/lib/seo";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#012f22",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.fullName,
  // Google Search Console ownership (the same code is also served as a file in /public).
  verification: { google: "SZrwUuBULWqmTPJVOExzckHxPNYhBjID2ymxBes6s-s" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  keywords: [
    "property management Pune",
    "housing society management",
    "facility management Pune",
    "developer handover",
    "pre-possession management",
    "society maintenance",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.fullName,
    title: `${site.fullName} | Integrated facility management in ${site.city}`,
    description: site.description,
    images: [ogImage],
  },
  // X (Twitter). Without a handle there is no "site" value; add one here when the account exists.
  twitter: {
    card: "summary_large_image",
    title: `${site.fullName} | Integrated facility management in ${site.city}`,
    description: site.description,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
  // iOS home screen title and Android/PWA colour.
  appleWebApp: { title: site.name, capable: true, statusBarStyle: "default" },
  formatDetection: { telephone: true, email: true, address: true },
  title: {
    default: `${site.fullName} | Integrated facility management in ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

const orgId = `${site.url}/#organization`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": orgId,
      name: site.fullName,
      alternateName: site.name,
      slogan: site.tagline,
      url: site.url,
      logo: abs("/icon.png"),
      image: abs("/opengraph-image.jpg"),
      description: site.description,
      areaServed: { "@type": "City", name: site.city },
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressRegion: site.region,
        addressCountry: "IN",
        ...(site.contact.address ? { streetAddress: site.contact.address } : {}),
      },
      ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
      ...(site.contact.email ? { email: site.contact.email } : {}),
      contactPoint: site.contact.people.map((p) => ({
        "@type": "ContactPoint",
        contactType: "customer service",
        name: p.name,
        telephone: p.phone,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Marathi"],
      })),
      knowsAbout: ["Property management", "Facility management", "Housing society administration", "Pre-possession readiness"],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.fullName,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${urbanist.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={structuredData} />
        <Preloader />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
