import HeroSection from "@/components/home/hero-section";
import FeaturesGrid from "@/components/home/features-grid";
import MarketplacePreview from "@/components/home/marketplace-preview";
import VehicleInfoSection from "@/components/home/vehicle-info-section";
import AppFeatures from "@/components/home/app-features";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesGrid />
      <MarketplacePreview />
      <VehicleInfoSection />
      <AppFeatures />
    </>
  );
}
