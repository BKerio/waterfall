import { Button } from '@/components/ui/button';

const SolutionsSection = () => {
  const solutions = [
    {
      id: 'ugw',
      name: 'UGW',
      fullName: 'Unidirectional Gateway',
      title: 'Unbreachable access to OT data',
      description: 'Secure one-way data transfer from OT to IT networks',
      image: '/product-ugw.jpg',
      primaryColor: 'from-blue-600 to-blue-800',
    },
    {
      id: 'hera',
      name: 'HERA',
      fullName: 'Hardware Enforced Remote Access',
      title: 'Remote Access, without network connectivity',
      description: 'Secure remote access to OT devices without network exposure',
      image: '/product-hera.jpg',
      primaryColor: 'from-red-600 to-pink-700',
    },
  ];

  return (
    <section id="solutions" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy to-pink-900/20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Waterfall Security's Cyber-Physical Solutions
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Streamline operations across critical boundaries, with cyber-physical protection
          </p>
        </div>

        {/* Solution cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={solution.id}
              className="group relative glass-card rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-glow-lg hover:border-red-accent/30 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Card gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.primaryColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="relative p-8">
                {/* Product name */}
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl font-bold text-white">{solution.name}</span>
                  <span className="text-sm text-white/50">{solution.fullName}</span>
                </div>

                {/* Product title */}
                <h3 className="text-xl font-semibold text-white mb-4">
                  {solution.title}
                </h3>

                {/* Product image */}
                <div className="relative my-6 rounded-2xl overflow-hidden bg-navy-light/50">
                  <img
                    src={solution.image}
                    alt={solution.name}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 rounded-full px-6"
                  >
                    Learn More
                  </Button>
                  <Button
                    className="bg-red-accent hover:bg-red-dark text-white rounded-full px-6"
                  >
                    Schedule Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
