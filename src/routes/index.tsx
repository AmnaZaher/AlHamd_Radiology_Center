import { createFileRoute } from "@tanstack/react-router";
import { SiteProvider } from "@/lib/i18n";
import { Header } from "@/components/site/Header";
import { Floating } from "@/components/site/Floating";
import {
  About,
  Booking,
  Contact,
  CtaBand,
  Faq,
  Footer,
  Hero,
  Hours,
  Services,
  Testimonials,
  WhyUs,
} from "@/components/site/Sections";

const TITLE = "مركز الحمد للأشعة | Al-Hamd Radiology Center";
const DESC =
  "مركز الحمد للأشعة: سونار، دوبلر، إيكو ورسم قلب بدقة وسرعة. Al-Hamd Radiology Center — ultrasound, Doppler and cardiac imaging with same-day results.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: "Al-Hamd Radiology Center",
          alternateName: "مركز الحمد للأشعة",
          description: DESC,
          telephone: "+201017648434",
          medicalSpecialty: "Radiology",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Television St., entrance of El-Marwa Hotel St., next to Jasmine Stores",
            addressLocality: "Luxor",
            addressCountry: "EG",
          },
          openingHours: ["Sa-Th 09:00-23:00", "Fr 15:00-23:00"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Services />
          <CtaBand />
          <WhyUs />
          <Hours />
          <About />
          <Testimonials />
          <Faq />
          <Booking />
          <Contact />
        </main>
        <Footer />
        <Floating />
      </div>
    </SiteProvider>
  );
}
