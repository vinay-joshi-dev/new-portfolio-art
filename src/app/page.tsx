import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { OrganicCursor } from "@/components/OrganicCursor";
import { HeroSection } from "@/components/HeroSection";
import { IntroductionSection } from "@/components/IntroductionSection";
import { GrowingGallery } from "@/components/GrowingGallery";
import { ColorLaboratory } from "@/components/ColorLaboratory";
import { ShapeOfThings } from "@/components/ShapeOfThings";
import { ImpossibleGarden } from "@/components/ImpossibleGarden";
import { FinalComposition } from "@/components/FinalComposition";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <div className="paper-grain-overlay" aria-hidden="true" />
      <OrganicCursor />
      <main className="relative w-full">
        <HeroSection />
        <IntroductionSection />
        <GrowingGallery />
        <ColorLaboratory />
        <ShapeOfThings />
        <ImpossibleGarden />
        <FinalComposition />
      </main>
    </SmoothScrollProvider>
  );
}
