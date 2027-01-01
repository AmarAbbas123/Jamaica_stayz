import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IntroStory } from "@/components/IntroStory";
import { FeaturedVilla } from "@/components/FeaturedVilla";
import { VillaSpaces } from "@/components/VillaSpaces";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Attraction } from "@/components/Attraction";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-deep-green">
      <Header />
      <main>
        <Hero />
        <IntroStory />
        <FeaturedVilla />
        <VillaSpaces />
        <PhotoGallery />
        <Attraction />
      </main>
    </div>
  );
}
