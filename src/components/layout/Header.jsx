import React, { useState } from "react";

import { Link, useLocation } from "react-router-dom";

/**
 * Highly customizable Header component with Glassmorphic Pill Design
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
  variant = "default",
  leftAddon,
  rightAddon,
  showLogo = true,
  className = "",
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();

  const isMinimal = variant === "minimal";
  const isOnboarding = variant === "onboarding";

  // Check if a link is currently active
  const isActive = (path) => {
    if (path.startsWith("#")) {
      return location.hash === path;
    }
    return location.pathname === path;
  };

  return (
    <>
      <header className={`w-full z-50 transition-all duration-300 ${sticky ? "sticky top-0 pointer-events-none" : "relative"} ${className}`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 pointer-events-auto">
          <div
            className={`transition-all duration-300 ${
              isMinimal
                ? "bg-transparent py-2 flex justify-between items-center"
                : "glass-pill rounded-full shadow-warm-md flex justify-between items-center py-3.5 px-6 md:px-8 hover:shadow-warm-lg hover:border-primary/20"
            }`}
          >
            {/* Left Section: Logo, Left Addon & Desktop Nav */}
            <div className="flex items-center gap-8 lg:gap-12">
              {showLogo && (
                <Link to="/" className="flex items-center gap-2 group relative">
                  {logo ? (
                    logo
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <span className="text-xl md:text-2xl font-black tracking-tight text-primary transition-transform duration-300 group-hover:scale-[1.02]">
                        {logoText}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse shadow-sm shadow-primary/20"></span>
                    </div>
                  )}
                </Link>
              )}

              {leftAddon && <div className="hidden lg:block">{leftAddon}</div>}

              {!isMinimal && navItems.length > 0 && (
                <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                  {navItems.map((item, idx) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={idx}
                        to={item.href}
                        className={`nav-highlighter py-1.5 text-sm font-extrabold tracking-wide transition-all duration-300 flex items-center gap-1.5 ${
                          active ? "text-primary active" : "text-on-surface-variant hover:text-primary hover:scale-[1.03]"
                        }`}
                      >
                        {item.icon && <span className="material-symbols-outlined text-lg">{item.icon}</span>}
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              )}
            </div>

            {/* Right Section: Actions & Buttons */}
            <div className="flex items-center gap-4">
              {rightAddon}

              {!isMinimal && (
                <div className="hidden md:flex items-center gap-3">
                  {actions.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={action.onClick}
                      className={`
                        flex items-center gap-2 font-black px-5 py-2.5 rounded-full transition-all active:scale-95 text-xs uppercase tracking-wider
                        ${
                          action.variant === "primary"
                            ? "bg-primary text-white shadow-warm-md hover:shadow-warm-lg hover:bg-primary/95 hover:translate-y-[-1px]"
                            : action.variant === "outline"
                              ? "border-2 border-primary/80 text-primary hover:bg-primary/5"
                              : "text-primary hover:bg-primary/5 px-4"
                        }
                      `}
                    >
                      {action.icon && <span className="material-symbols-outlined text-base">{action.icon}</span>}
                      {action.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Mobile Drawer Toggle */}
              {!isMinimal && (
                <button
                  onClick={() => setIsDrawerOpen(true)}
                  className="md:hidden flex items-center justify-center text-primary hover:bg-primary/5 p-2 rounded-full active:scale-95 transition-all duration-200"
                >
                  <span className="material-symbols-outlined text-3xl">menu</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 md:hidden bg-on-background/15 backdrop-blur-sm transition-opacity duration-300 ${
          isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsDrawerOpen(false)}
      />

      {/* Mobile Drawer Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 max-w-[80vw] bg-surface/98 backdrop-blur-xl border-l border-outline-variant/20 shadow-warm-lg p-6 flex flex-col justify-between transform transition-transform duration-300 ease-out md:hidden ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-outline-variant/10">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black text-primary tracking-tight">{logoText}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></span>
            </div>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="text-on-surface hover:text-primary p-1.5 rounded-full hover:bg-primary/5 transition-all"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>

          <nav className="flex flex-col gap-5">
            {navItems.map((item, idx) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={idx}
                  to={item.href}
                  onClick={() => setIsDrawerOpen(false)}
                  className={`drawer-item-stagger flex items-center gap-3 text-base font-extrabold tracking-wide transition-colors py-2 px-3 rounded-xl ${
                    active ? "bg-primary/5 text-primary" : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  {item.icon && <span className="material-symbols-outlined text-xl">{item.icon}</span>}
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-outline-variant/10 pt-6">
          {actions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsDrawerOpen(false);
                action.onClick();
              }}
              className={`w-full py-3 rounded-full font-black transition-all active:scale-95 text-center tracking-wider text-xs uppercase ${
                action.variant === "primary"
                  ? "bg-primary text-white shadow-warm-md hover:bg-primary/95"
                  : action.variant === "outline"
                    ? "border-2 border-primary text-primary hover:bg-primary/5"
                    : "text-primary hover:bg-primary/5"
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Header;
