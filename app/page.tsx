import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IntroStory } from "@/components/IntroStory";
import { FeaturedVilla } from "@/components/FeaturedVilla";
import { VillaSpaces } from "@/components/VillaSpaces";
import { PhotoGallery } from "@/components/PhotoGallery";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#0B131C]">
      <Header />
      <main>
        <Hero />
        <IntroStory />
        <FeaturedVilla />
        <VillaSpaces />
        <PhotoGallery />
      </main>
    </div>
  );
}
