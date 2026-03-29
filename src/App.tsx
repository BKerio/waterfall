import '@/App.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/sections/HeroSection';
import SolutionsSection from '@/sections/SolutionsSection';
import IndustrySection from '@/sections/IndustrySection';
import HowCanISection from '@/sections/HowCanISection';
import StatsSection from '@/sections/StatsSection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import PartnersSection from '@/sections/PartnersSection';
import UpdatesSection from '@/sections/UpdatesSection';
import CTASection from '@/sections/CTASection';

function App() {
  return (
    <div className="min-h-screen bg-navy">
      <Navigation />
      <main>
        <HeroSection />
        <SolutionsSection />
        <IndustrySection />
        <HowCanISection />
        <StatsSection />
        <TestimonialsSection />
        <PartnersSection />
        <UpdatesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
