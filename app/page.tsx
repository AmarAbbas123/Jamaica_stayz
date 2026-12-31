import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeaturedVilla } from "@/components/FeaturedVilla";
import { PhotoGallery } from "@/components/PhotoGallery";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#14302C]">
      <Header />
      <main>
        <Hero />
        <FeaturedVilla />
        <PhotoGallery />
      </main>
    </div>
  );
}
