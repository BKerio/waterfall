import { ArrowRight } from 'lucide-react';

const PartnersSection = () => {
  const partners = [
    { name: 'Fortinet', logo: 'FORTINET' },
    { name: 'Tenable', logo: 'tenable' },
    { name: 'GE Vernova', logo: 'GE VERNOVA' },
    { name: 'Alstom', logo: 'ALSTOM' },
    { name: 'Siemens Energy', logo: 'SIEMENS energy' },
    { name: 'Carahsoft', logo: 'carahsoft' },
    { name: 'AVEVA', logo: 'AVEVA' },
    { name: 'Emerson', logo: 'EMERSON' },
    { name: 'Yokogawa', logo: 'YOKOGAWA' },
  ];

  return (
    <section id="partners" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy to-navy-light" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Our partners
          </h2>
        </div>

        {/* Partners grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className="group glass-card rounded-2xl p-6 lg:p-8 flex items-center justify-center min-h-[100px] transition-all duration-300 hover:border-red-accent/30 hover:shadow-glow cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="text-lg lg:text-xl font-bold text-white/80 group-hover:text-white transition-colors tracking-wider">
                {partner.logo}
              </span>
            </div>
          ))}
        </div>

        {/* Learn more link */}
        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-red-accent hover:text-red-400 transition-colors group"
          >
            Learn more
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
