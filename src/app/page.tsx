
import Header from "@/app/components/Header";
import HeroSection from "@/app/components/HeroSection";
import WaterSplash from "@/app/components/WaterSplash";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen font-[family-name:var(--font-geist-sans)]">
      <Header />
      <HeroSection />
        <WaterSplash />
    </div>
  );
}
