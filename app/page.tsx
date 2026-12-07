import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { FeaturedDonuts } from "@/components/sections/FeaturedDonuts";
import { BrandStory } from "@/components/sections/BrandStory";
import { BestSellers } from "@/components/sections/BestSellers";
import { Testimonials } from "@/components/sections/Testimonials";
import { Newsletter } from "@/components/sections/Newsletter";
import { SITE_URL, WHATSAPP_NUMBER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Donuts, the long way",
  description:
    "Cold-fermented, hand-glazed donuts baked once a day in Cairo. Signature boxes, a seasonal counter and catering.",
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Dough Theory",
  description:
    "Small-batch, cold-fermented donuts hand-glazed every morning in Cairo.",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-box.jpg`,
  telephone: `+${WHATSAPP_NUMBER}`,
  servesCuisine: "Donuts",
  priceRange: "EGP 65–95",
  currenciesAccepted: "EGP",
  paymentAccepted: "Cash, Credit Card",
  address: {
    "@type": "PostalAddress",
    streetAddress: "14 Brazil St.",
    addressLocality: "Zamalek",
    addressRegion: "Cairo",
    addressCountry: "EG",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  hasMenu: `${SITE_URL}/#featured`,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, hand-written data — no user input involved.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <FeaturedDonuts />
        <BrandStory />
        <BestSellers />
        <Testimonials />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  );
}
