import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Highly customizable Header component
 * @param {Object} props
 * @param {string} props.logoText - Text to display as logo
 * @param {React.ReactNode} props.logo - Optional element for complex logos
 * @param {Array} props.navItems - { label, href, icon }
 * @param {Array} props.actions - { label, onClick, icon, variant: 'primary'|'text'|'outline' }
 * @param {boolean} props.sticky - Whether header should stick to top
 * @param {string} props.variant - 'default' | 'onboarding' | 'minimal'
 * @param {React.ReactNode} props.leftAddon - Extra content on the left
 * @param {React.ReactNode} props.rightAddon - Extra content on the right
 */
const Header = ({
  logoText = "TiffinAI",
  logo,
  navItems = [],
  actions = [],
  sticky = true,
  variant = 'default',
  leftAddon,
  rightAddon,
  showLogo = true,
  className = ""
}) => {
  const isMinimal = variant === 'minimal';
  const isOnboarding = variant === 'onboarding';

  return (
    <header 
      className={`w-full z-50 transition-all duration-300 ${
        sticky ? 'sticky top-0 shadow-sm' : 'relative'
      } ${
        isOnboarding ? 'bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10' : 'bg-surface border-b border-outline-variant/10'
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-8 py-4 md:py-6">
        {/* Left Section: Logo & Nav */}
        <div className="flex items-center gap-12">
          {showLogo && (
            <Link to="/" className="flex items-center gap-2 group">
              {logo ? logo : (
                <span className="text-2xl font-bold tracking-tight text-primary group-hover:scale-105 transition-transform">
                  {logoText}
                </span>
              )}
            </Link>
          )}

          {leftAddon && <div className="hidden lg:block">{leftAddon}</div>}

          {!isMinimal && navItems.length > 0 && (
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item, idx) => (
                <Link
                  key={idx}
                  to={item.href}
                  className="flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors hover:scale-105"
                >
                  {item.icon && (
                    <span className="material-symbols-outlined text-lg">{item.icon}</span>
                  )}
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        {/* Right Section: Actions & Buttons */}
        <div className="flex items-center gap-4 md:gap-6">
          {rightAddon}

          {!isMinimal && actions.map((action, idx) => (
            <button
              key={idx}
              onClick={action.onClick}
              className={`
                flex items-center gap-2 font-bold px-4 py-2 rounded-full transition-all active:scale-95
                ${action.variant === 'primary' 
                  ? 'bg-primary text-white shadow-md hover:shadow-lg hover:bg-primary/90' 
                  : action.variant === 'outline'
                  ? 'border-2 border-primary text-primary hover:bg-primary/5'
                  : 'text-primary hover:underline'
                }
                text-sm uppercase tracking-wider
              `}
            >
              {action.icon && (
                <span className="material-symbols-outlined text-xl">{action.icon}</span>
              )}
              {action.label}
            </button>
          ))}

          {/* Mobile Menu Icon (Placeholder for functionality) */}
          <button className="md:hidden text-primary hover:bg-primary/5 p-2 rounded-xl">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
