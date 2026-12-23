import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { AppMarquee } from "@/components/app-marquee";
import { Features } from "@/components/features";
import { Control } from "@/components/control";
import { HowItWorks } from "@/components/how-it-works";
import { Tools } from "@/components/tools";
import { Faq } from "@/components/faq";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";
import { faqs } from "@/lib/faq";
import { description, site } from "@/lib/site";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Android 7.0 or newer",
    url: site.siteUrl,
    publisher: { "@type": "Organization", name: site.publisher },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main>
        <Hero />
        <AppMarquee />
        <Features />
        <Control />
        <HowItWorks />
        <Tools />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
