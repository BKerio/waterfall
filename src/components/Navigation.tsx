import { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    {
      label: 'Solutions',
      href: '#solutions',
      dropdown: [
        { label: 'HERA', href: '#' },
        { label: 'Unidirectional Gateway', href: '#' },
      ],
    },
    {
      label: 'Technology',
      href: '#technology',
      dropdown: [
        { label: 'HERA', href: '#' },
        { label: 'WF-600', href: '#' },
        { label: 'WF-500', href: '#' },
        { label: 'Waterfall for IDS', href: '#' },
      ],
    },
    {
      label: 'OT Insights Center',
      href: '#insights',
    },
    {
      label: 'Partners',
      href: '#partners',
      dropdown: [
        { label: 'Partner Programs', href: '#' },
        { label: 'Our Partners', href: '#' },
      ],
    },
    {
      label: 'About Waterfall',
      href: '#about',
      dropdown: [
        { label: 'Company', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'News', href: '#' },
      ],
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-navy/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="relative">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 2L4 10V22L16 30L28 22V10L16 2Z"
                  fill="#e31e3c"
                  fillOpacity="0.2"
                />
                <path
                  d="M16 6L8 11.5V18.5L16 24L24 18.5V11.5L16 6Z"
                  fill="#e31e3c"
                />
                <path
                  d="M16 10L12 13V17L16 20L20 17V13L16 10Z"
                  fill="white"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-white">waterfall</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center gap-1 px-4 py-2 text-sm text-white/80 hover:text-white transition-colors"
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown className="w-4 h-4 transition-transform" />
                  )}
                </a>
                
                {/* Dropdown */}
                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-navy-light border border-white/10 rounded-lg shadow-xl overflow-hidden animate-fade-in-up">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem.label}
                        href={subItem.href}
                        className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        {subItem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button
              className="bg-red-accent hover:bg-red-dark text-white px-6 py-2 rounded-full font-medium transition-all hover:shadow-glow"
            >
              Contact us
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-navy-light border-t border-white/10 animate-fade-in-up">
          <nav className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </div>
            ))}
            <div className="pt-4">
              <Button className="w-full bg-red-accent hover:bg-red-dark text-white rounded-full">
                Contact us
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navigation;
