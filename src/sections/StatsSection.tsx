import { useEffect, useState, useRef } from 'react';
import { Calendar, Globe, BarChart3, Users, Lightbulb } from 'lucide-react';

interface StatItemProps {
  value: string;
  label: string;
  icon: React.ElementType;
  delay: number;
}

const StatItem = ({ value, label, icon: Icon, delay }: StatItemProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="flex justify-center mb-3">
        <div className="w-12 h-12 rounded-xl bg-red-accent/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-red-accent" />
        </div>
      </div>
      <div className="text-4xl lg:text-5xl font-bold text-red-accent mb-2">
        {value}
      </div>
      <div className="text-white/60 text-sm">{label}</div>
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { value: '2007', label: 'Founded', icon: Calendar },
    { value: '>1000', label: 'Sites', icon: Globe },
    { value: '>20', label: 'Verticals', icon: BarChart3 },
    { value: '6', label: 'Global Sales & Ops Hubs', icon: Users },
    { value: '14', label: 'Published Patents', icon: Lightbulb },
  ];

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy-light to-navy" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Thousands of sites globally
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
              delay={index * 100}
            />
          ))}
        </div>

        {/* World map */}
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src="/blog-webinar.jpg"
            alt="Global Presence"
            className="w-full h-64 lg:h-80 object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
          
          {/* Location markers overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-white/80 text-lg font-medium">
                Protecting critical infrastructure worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
