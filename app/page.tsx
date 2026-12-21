import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { AppMarquee } from "@/components/app-marquee";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { Tools } from "@/components/tools";
import { Faq } from "@/components/faq";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AppMarquee />
        <Features />
        <HowItWorks />
        <Tools />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
