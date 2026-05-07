import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Areas } from "@/components/Areas";
import { About } from "@/components/About";
import { Differentials } from "@/components/Differentials";
import { CTA } from "@/components/CTA";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink text-snow">
      <Header />
      <Hero />
      <Areas />
      <About />
      <Differentials />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppFloat />
      <RevealOnScroll />
    </main>
  );
}
