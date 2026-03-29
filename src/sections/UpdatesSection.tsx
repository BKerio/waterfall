import { ArrowRight } from 'lucide-react';

const UpdatesSection = () => {
  const updates = [
    {
      id: 1,
      type: 'past webinars',
      title: 'Webinar: 2026 OT Cyber Threat Report',
      excerpt: 'This webinar covers the record-breaking costs of consequences, what is behind the drop in ransomware attacks and the key defensive developments of 2025, in light of these threats...',
      date: 'March 25, 2026',
      image: '/blog-webinar.jpg',
    },
    {
      id: 2,
      type: 'Blog',
      title: '80K Stryker Devices Wiped Following Iran-Attributed Attack',
      excerpt: 'Stryker produces medical devices. An Iran-attributed attack erased 80K devices as a result of an intrusion into the Microsoft Cloud and an instruction to erase/reset the devices...',
      date: 'March 24, 2026',
      image: '/blog-stryker.jpg',
    },
    {
      id: 3,
      type: 'Blog',
      title: 'Cyber-Informed Engineering Recognized with Cyber Policy Award for Research Impact',
      excerpt: 'The recognition of CIE highlights a broader shift in how cyber risk is being understood and managed in industrial environments...',
      date: 'March 18, 2026',
      image: '/blog-award.jpg',
    },
  ];

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-light to-navy" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Latest updates
          </h2>
        </div>

        {/* Updates grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {updates.map((update, index) => (
            <article
              key={update.id}
              className="group glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:border-red-accent/30 hover:shadow-glow cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={update.image}
                  alt={update.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Type badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-red-accent text-white text-xs font-medium rounded-full">
                    {update.type}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 group-hover:text-red-accent transition-colors">
                  {update.title}
                </h3>
                <p className="text-white/60 text-sm mb-4 line-clamp-3">
                  {update.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-white/40 text-sm">{update.date}</span>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-sm text-red-accent hover:text-red-400 transition-colors"
                  >
                    Read more
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpdatesSection;
