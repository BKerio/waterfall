import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      title: 'Very reliable with SUPERB support!',
      industry: 'Energy and Utilities',
      size: '<50M USD',
      location: 'USA',
      quote: 'I would say that the solutions does not need any further administration. You just install, configure and can forget - it works without an interruption!',
      rating: 5,
    },
    {
      id: 2,
      title: 'This solution brings us peace of mind',
      industry: 'Energy and Utilities Industry',
      size: '250M-500M USD',
      location: 'France',
      quote: 'This is an unusual equipment to install in our infrastructure: it requires some adaptation for network / systems teams but once it gets adopted, it allows strong security.',
      rating: 5,
    },
    {
      id: 3,
      title: 'Very satisfied with the products',
      industry: 'Healthcare and Biotech',
      size: '<50M USD',
      location: 'USA',
      quote: 'Very satisfied with the products and it works to secure our outbound data. The waterfall unidirectional gateways have been a great addition to our environment.',
      rating: 5,
    },
    {
      id: 4,
      title: 'Great Product and Service',
      industry: 'Energy and Utilities',
      size: '10M-30M USD',
      location: 'USA',
      quote: 'Overall experience working with Waterfall for the product selection have been great one. The Waterfall rep reviewed our requirements very carefully and then recommends unidirectional security gateway that best met our needs.',
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            What People Say
          </h2>
        </div>

        {/* Testimonials carousel */}
        <div className="relative">
          {/* Navigation buttons */}
          <div className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 z-10">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-navy-light/80 border-white/20 text-white hover:bg-white/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </div>
          <div className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 z-10">
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-navy-light/80 border-white/20 text-white hover:bg-white/10"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Cards container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="glass-card rounded-3xl p-8 lg:p-12 max-w-3xl mx-auto">
                    {/* Quote icon */}
                    <div className="flex justify-center mb-6">
                      <Quote className="w-10 h-10 text-red-accent/50" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl lg:text-2xl font-bold text-white text-center mb-4">
                      {testimonial.title}
                    </h3>

                    {/* Meta info */}
                    <div className="flex flex-wrap justify-center gap-2 mb-6 text-sm text-white/50">
                      <span>{testimonial.industry}</span>
                      <span>|</span>
                      <span>{testimonial.size}</span>
                      <span>|</span>
                      <span>{testimonial.location}</span>
                    </div>

                    {/* Stars */}
                    <div className="flex justify-center gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-gold text-gold"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-white/70 text-center leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-red-accent'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
