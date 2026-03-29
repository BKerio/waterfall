import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-light">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(227,30,60,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(194,24,89,0.1)_0%,_transparent_50%)]" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Enabling OT with{' '}
              <span className="text-gradient">Cyber-Physical Protection</span>
            </h1>
            
            <p className="text-lg text-white/70 max-w-xl leading-relaxed">
              Waterfall Security enables secure and reliable operations through our 
              software-enabled hardware platforms. Our solutions protect against both 
              today's cybersecurity challenges and those yet to come.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                className="group bg-red-accent hover:bg-red-dark text-white px-8 py-6 rounded-full font-medium text-base transition-all hover:shadow-glow-lg"
              >
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  Free consultation
                </span>
              </Button>
            </div>
          </div>

          {/* Right content - Hero Image */}
          <div className="relative flex justify-center lg:justify-end animate-slide-in-right">
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-red-accent/20 blur-3xl rounded-full scale-75" />
              
              <img
                src="/hero-facility.jpg"
                alt="Protected Industrial Facility"
                className="relative w-full max-w-lg lg:max-w-xl rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent" />
    </section>
  );
};

export default HeroSection;
