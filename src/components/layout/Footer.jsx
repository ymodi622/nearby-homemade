import React from "react";

import { Link } from "react-router-dom";

/**
 * Highly customizable Footer component with Warm Editorial Directory Design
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
    { label: "Food Safety", href: "/safety" },
  ],
  variant = "default",
  className = "",
}) => {
  const isMinimal = variant === "minimal" || variant === "onboarding";

  // Beautiful defaults for social icons if none supplied
  const defaultSocials =
    socials.length > 0
      ? socials
      : [
          { icon: "star", href: "#", label: "Instagram" },
          { icon: "favorite", href: "#", label: "Facebook" },
          { icon: "share", href: "#", label: "Twitter" },
          { icon: "restaurant", href: "#", label: "Pinterest" },
        ];

  return (
    <footer className={`w-full bg-surface-container-low border-t border-outline-variant/20 relative overflow-hidden ${className}`}>
      {/* Editorial subtle paper texture overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-repeat opacity-[0.20] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20 relative z-10">
        {!isMinimal && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16 mb-16">
            {/* Column 1 & 2: Brand Info & Socials */}
            <div className="lg:col-span-2 space-y-6">
              <Link to="/" className="inline-flex items-center gap-1.5 group">
                <span className="text-2xl font-black text-primary tracking-tight transition-transform duration-300 group-hover:scale-[1.02]">
                  {logoText}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse shadow-sm shadow-primary/20"></span>
              </Link>

              <p className="text-base text-on-surface-variant leading-relaxed max-w-sm font-medium">{description}</p>

              <div className="flex gap-3 pt-2">
                {defaultSocials.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    aria-label={social.label || "Social Link"}
                    className="w-10 h-10 bg-primary/5 border border-outline-variant/25 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-transparent hover:scale-110 active:scale-95 transition-all duration-300 shadow-warm-sm"
                  >
                    <span className="material-symbols-outlined text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Column 3 & 4: Custom Sections */}
            {sections.map((section, sIdx) => (
              <div key={sIdx} className="flex flex-col gap-5">
                <h5 className="font-black text-xs uppercase tracking-widest text-primary">{section.title}</h5>
                <ul className="flex flex-col gap-3.5 text-sm font-bold text-on-surface-variant">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link to={link.href} className="hover:text-primary transition-all hover:translate-x-1 inline-block transform">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Column 5: Newsletter Subscription (Visual Wow-Factor) */}
            <div className="lg:col-span-2 space-y-5 bg-surface-container/60 rounded-3xl p-6 md:p-8 border border-outline-variant/15 shadow-warm-sm backdrop-blur-sm">
              <h5 className="font-black text-xs uppercase tracking-widest text-primary flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">local_post_office</span> Keep in Touch
              </h5>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Get weekly curated home menus, local chef stories, and neighborhood kitchen recommendations.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-2 relative pt-1">
                <input
                  type="email"
                  placeholder="Your email address..."
                  className="w-full px-5 py-3 rounded-full bg-surface border border-outline-variant/30 text-sm focus:outline-none focus:border-primary/50 text-on-surface font-semibold placeholder-on-surface-variant/45 transition-all shadow-inner"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-primary text-white text-xs font-black uppercase tracking-wider hover:bg-primary/95 transition-all active:scale-95 shadow-warm-md hover:translate-y-[-1px]"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Bottom Bar */}
        <div
          className={`flex flex-col md:flex-row justify-between items-center gap-6 ${!isMinimal ? "pt-8 border-t border-outline-variant/15" : ""} text-xs text-on-surface-variant font-extrabold tracking-wide`}
        >
          <div className="flex items-center gap-2">
            <span>
              © {new Date().getFullYear()} {logoText}. Handcrafted with love.
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {bottomLinks.map((link, idx) => (
              <Link key={idx} to={link.href} className="hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          {!isMinimal && (
            <div className="flex items-center gap-4 text-on-surface-variant/90">
              <span className="flex items-center gap-1.5 hover:text-primary cursor-pointer transition-colors">
                <span className="material-symbols-outlined text-base">language</span> English (US)
              </span>
              <span className="flex items-center gap-1.5 hover:text-primary cursor-pointer transition-colors">
                <span className="material-symbols-outlined text-base">payments</span> USD ($)
              </span>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
