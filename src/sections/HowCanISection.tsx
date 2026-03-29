import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Newspaper, Cloud, Eye, Network, Shield, ClipboardCheck, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HowCanISection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const questions = [
    {
      id: 1,
      question: 'How can I keep my facilities out of the news?',
      icon: Newspaper,
    },
    {
      id: 2,
      question: 'How can I connect my OT data to the cloud, safely?',
      icon: Cloud,
    },
    {
      id: 3,
      question: 'How can I get secure visibility into my OT systems?',
      icon: Eye,
    },
    {
      id: 4,
      question: 'How can I access my OT networks, safely?',
      icon: Network,
    },
    {
      id: 5,
      question: 'How can I launch my industrial cybersecurity program?',
      icon: Shield,
    },
    {
      id: 6,
      question: 'How can I comply with OT / industrial security standards and regulations?',
      icon: ClipboardCheck,
    },
    {
      id: 7,
      question: 'How can I protect my OT networks from ransomware?',
      icon: Lock,
    },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy" />

      <div className="relative">
        {/* Navigation buttons */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full bg-navy-light/80 border-white/20 text-white hover:bg-white/10 hover:border-white/40"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full bg-navy-light/80 border-white/20 text-white hover:bg-white/10 hover:border-white/40"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide px-16 py-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {questions.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex-shrink-0 w-72 glass-card rounded-2xl p-6 transition-all duration-300 hover:border-red-accent/30 hover:shadow-glow cursor-pointer group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-red-accent/10 flex items-center justify-center mb-4 group-hover:bg-red-accent/20 transition-colors">
                  <Icon className="w-6 h-6 text-red-accent" />
                </div>

                {/* Question */}
                <h3 className="text-white font-semibold mb-4 line-clamp-3">
                  {item.question}
                </h3>

                {/* CTA */}
                <a
                  href="#"
                  className="inline-flex items-center text-sm text-red-accent hover:text-red-400 transition-colors"
                >
                  Discover how
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowCanISection;
