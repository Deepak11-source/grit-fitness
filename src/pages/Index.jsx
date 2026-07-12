import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { ProductsSection } from "@/components/ProductsSection";
import { TrainingSection } from "@/components/TrainingSection";
import { LessonsSection } from "@/components/LessonsSection";
import { MarqueeSection } from "@/components/MarqueeSection";
import { AboutSection } from "@/components/AboutSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
const Index = () => {
  return (
    <main className="relative overflow-hidden">
      <Navigation />
      <HeroSection />
      <ManifestoSection />
      <ProductsSection />
      <TrainingSection />
      <MarqueeSection />
      <LessonsSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  );
};
export default Index;
