import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Highly customizable Footer component
 * @param {Object} props
 * @param {string} props.logoText - Brand name
 * @param {string} props.description - Brief tagline or description
 * @param {Array} props.sections - [{ title, links: [{ label, href }] }]
 * @param {Array} props.socials - [{ icon, href }]
 * @param {Array} props.bottomLinks - [{ label, href }]
 * @param {string} props.variant - 'default' | 'minimal' | 'onboarding'
 */
const Footer = ({
  logoText = "TiffinAI",
  description = "Connecting local culinary talents with busy professionals who miss home-cooked warmth.",
  sections = [],
  socials = [],
  bottomLinks = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Food Safety", href: "/safety" }
  ],
  variant = 'default',
  className = ""
}) => {
  const isMinimal = variant === 'minimal' || variant === 'onboarding';

  return (
    <footer className={`w-full bg-surface border-t border-outline-variant/10 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        {!isMinimal && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand Info */}
            <div className="lg:col-span-2 space-y-6">
              <Link to="/" className="text-2xl font-bold text-primary tracking-tight">
                {logoText}
              </Link>
              <p className="text-base text-on-surface-variant leading-relaxed max-w-sm">
                {description}
              </p>
              <div className="flex gap-4">
                {socials.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <span className="material-symbols-outlined">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Custom Sections */}
            {sections.map((section, sIdx) => (
              <div key={sIdx} className="flex flex-col gap-6">
                <h5 className="font-black text-xs uppercase tracking-widest text-on-surface">
                  {section.title}
                </h5>
                <ul className="flex flex-col gap-4 text-sm text-on-surface-variant">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link 
                        to={link.href} 
                        className="hover:text-primary transition-colors hover:translate-x-1 inline-block transform"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Bar */}
        <div className={`flex flex-col md:flex-row justify-between items-center gap-6 ${!isMinimal ? 'pt-8 border-t border-outline-variant/10' : ''} text-xs text-on-surface-variant font-medium`}>
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} {logoText}. Handcrafted with love.</span>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {bottomLinks.map((link, idx) => (
              <Link key={idx} to={link.href} className="hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          {!isMinimal && (
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">language</span> English (US)
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">payments</span> USD ($)
              </span>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
