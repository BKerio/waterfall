import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-cta" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8">
          Consult with a unidirectional<br />solutions architect
        </h2>

        <Button
          className="group bg-white text-red-accent hover:bg-white/90 px-8 py-6 rounded-full font-medium text-base transition-all hover:shadow-lg"
        >
          <span className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-red-accent/10 flex items-center justify-center group-hover:bg-red-accent/20 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
            Free consultation
          </span>
        </Button>
      </div>
    </section>
  );
};

export default CTASection;
