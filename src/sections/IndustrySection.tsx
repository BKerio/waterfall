import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Droplet, Train, Building2, Waves, Factory } from 'lucide-react';

const IndustrySection = () => {
  const [activeTab, setActiveTab] = useState('power');

  const industries = [
    {
      id: 'power',
      label: 'Power',
      icon: Zap,
      title: 'Cybersecurity for power plants',
      description: `Power utilities rest easy knowing that remote cyber attacks cannot reach through their Unidirectional Gateways to mis-operate control systems responsible for worker and public safety, for preventing damage to long-lead time turbines and other equipment, or for assuring continuous and efficient production of electric power.`,
      image: '/industry-power.jpg',
    },
    {
      id: 'oilgas',
      label: 'Oil & Gas',
      icon: Droplet,
      title: 'Cybersecurity for oil & gas',
      description: `Oil and gas companies protect their upstream, midstream, and downstream operations from remote cyber attacks. Unidirectional Gateways enable safe data transfer from OT to IT while maintaining absolute network segmentation.`,
      image: '/industry-oilgas.jpg',
    },
    {
      id: 'rail',
      label: 'Rail',
      icon: Train,
      title: 'Cybersecurity for rail systems',
      description: `Rail operators ensure the safety and reliability of signaling systems, train control, and passenger information systems. Unidirectional technology prevents remote attacks from reaching critical control networks.`,
      image: '/industry-rail.jpg',
    },
    {
      id: 'facilities',
      label: 'Facilities',
      icon: Building2,
      title: 'Cybersecurity for facilities',
      description: `Building management systems, HVAC, access control, and other smart building technologies are protected from cyber threats. Maintain operational continuity while connecting to central monitoring systems.`,
      image: '/industry-facilities.jpg',
    },
    {
      id: 'water',
      label: 'Water',
      icon: Waves,
      title: 'Cybersecurity for water utilities',
      description: `Water treatment and distribution systems are secured against cyber attacks that could affect water quality and supply. Protect SCADA systems while enabling safe data access for monitoring and compliance.`,
      image: '/industry-water.jpg',
    },
    {
      id: 'manufacturing',
      label: 'Manufacturing',
      icon: Factory,
      title: 'Cybersecurity for manufacturing',
      description: `Manufacturing plants protect their production lines, robotics, and quality control systems from cyber disruptions. Maintain uptime and product quality with hardware-enforced network segmentation.`,
      image: '/industry-manufacturing.jpg',
    },
  ];

  const activeIndustry = industries.find((i) => i.id === activeTab) || industries[0];

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Who we protect
          </h2>
        </div>

        {/* Industry tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <button
                key={industry.id}
                onClick={() => setActiveTab(industry.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === industry.id
                    ? 'bg-red-accent text-white shadow-glow'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {industry.label}
              </button>
            );
          })}
        </div>

        {/* Content area */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text content */}
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {activeIndustry.title}
            </h3>
            <p className="text-white/70 leading-relaxed">
              {activeIndustry.description}
            </p>
            <Button
              variant="outline"
              className="group border-white/20 text-white hover:bg-white/10 rounded-full px-6"
            >
              Learn more
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Image */}
          <div className="relative animate-slide-in-right">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={activeIndustry.image}
                alt={activeIndustry.title}
                className="w-full h-80 lg:h-96 object-cover transition-transform duration-700 hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustrySection;
