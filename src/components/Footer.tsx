import { Facebook, Linkedin, Twitter, Globe } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    solutions: {
      title: 'Solutions',
      links: [
        { label: 'HERA', href: '#' },
        { label: 'Unidirectional Gateway', href: '#' },
      ],
    },
    solutionsByIndustry: {
      title: 'Solutions (By Industry)',
      links: [
        { label: 'Electric Power', href: '#' },
        { label: 'Rail', href: '#' },
        { label: 'Manufacturing', href: '#' },
        { label: 'Oil & Gas', href: '#' },
        { label: 'Water & Wastewater', href: '#' },
        { label: 'Facilities', href: '#' },
        { label: 'Metals & Mining', href: '#' },
        { label: 'Government and Defense', href: '#' },
      ],
    },
    solutionsByNeed: {
      title: 'Solutions (I Need To)',
      links: [
        { label: 'Get visibility into my OT systems and networks', href: '#' },
        { label: 'Protect my OT networks from ransomware', href: '#' },
        { label: 'Connect remotely to devices in my OT network', href: '#' },
        { label: 'Make my forensic records tamper-proof', href: '#' },
        { label: 'Launch my industrial cybersecurity program', href: '#' },
        { label: 'Keep my facilities out of the news', href: '#' },
        { label: 'Comply with OT security standards', href: '#' },
        { label: 'Safely connect my OT data to the cloud', href: '#' },
      ],
    },
    technology: {
      title: 'Technology',
      links: [
        { label: 'HERA', href: '#' },
        { label: 'WF-600', href: '#' },
        { label: 'WF-500', href: '#' },
        { label: 'Waterfall for IDS', href: '#' },
        { label: 'WF-Flip', href: '#' },
        { label: 'WF-Secure Bypass', href: '#' },
        { label: 'Waterfall Blackbox', href: '#' },
        { label: 'Waterfall Central', href: '#' },
        { label: '3rd Party Integration', href: '#' },
      ],
    },
    about: {
      title: 'About Waterfall',
      links: [
        { label: 'Company', href: '#' },
        { label: 'Events', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'News', href: '#' },
      ],
    },
  };

  return (
    <footer className="relative bg-navy-dark pt-16 lg:pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6 mb-12">
          {/* Logo column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6">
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
              <span className="text-xl font-bold text-white">waterfall</span>
            </a>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.solutions.title}</h3>
            <ul className="space-y-2">
              {footerLinks.solutions.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions by Industry */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.solutionsByIndustry.title}</h3>
            <ul className="space-y-2">
              {footerLinks.solutionsByIndustry.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions by Need */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.solutionsByNeed.title}</h3>
            <ul className="space-y-2">
              {footerLinks.solutionsByNeed.links.slice(0, 6).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.technology.title}</h3>
            <ul className="space-y-2">
              {footerLinks.technology.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4">{footerLinks.about.title}</h3>
            <ul className="space-y-2">
              {footerLinks.about.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Copyright and legal links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-white/50">
              <span>© 2025 Waterfall | All Rights Reserved</span>
              <a href="#" className="hover:text-white transition-colors">Terms of use</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Legal</a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 hover:text-white transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 hover:text-white transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 hover:text-white transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>

            {/* Language selector */}
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-white/50" />
              <select className="bg-transparent text-white/60 text-sm border-none outline-none cursor-pointer">
                <option value="en" className="bg-navy">English</option>
                <option value="de" className="bg-navy">German</option>
                <option value="it" className="bg-navy">Italian</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
