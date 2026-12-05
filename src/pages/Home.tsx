import { HeroSection } from '../components/sections/HeroSection';
import { ServicesGrid } from '../components/sections/ServicesGrid';
import { WhoWeSupport } from '../components/sections/WhoWeSupport';

export function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <ServicesGrid />
      <WhoWeSupport />
    </div>
  );
}
