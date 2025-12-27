import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { Pricing } from "../components/Pricing";
import { About } from "../components/About";
import { CTA } from "../components/CTA";
import { Footer } from "../components/Footer";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <Hero />
      <Features />
      <Pricing />
      <About />
      <CTA />
      <Footer />
    </div>
  );
}