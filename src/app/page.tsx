import { ContactForm } from "@/components/ContactForm";
import { FaqSection } from "@/components/FaqSection";
import { FlowSection } from "@/components/FlowSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PricingSection } from "@/components/PricingSection";
import { ProofSection } from "@/components/ProofSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProofSection />
        <PricingSection />
        <FlowSection />
        <FaqSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
