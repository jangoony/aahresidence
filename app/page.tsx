import HeroSection from "@/components/HeroSection";
import LocationSelector from "@/components/LocationSelector";
import FacilitySection from "@/components/FacilitySection";
import LocationMap from "@/components/LocationMap";
import InquirySection from "@/components/InquirySection";
import NavigationBar from "@/components/NavigationBar";
import KakaoChatButton from "@/components/KakaoChatButton";

export default function Home() {
  return (
    <main className="min-h-screen">
      <NavigationBar />
      <HeroSection />
      <LocationSelector />
      <FacilitySection />
      <LocationMap />
      <InquirySection />
      <KakaoChatButton />
    </main>
  );
}
