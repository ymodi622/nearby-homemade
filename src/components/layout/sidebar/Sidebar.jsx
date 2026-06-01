import React, { useContext, useState, useEffect } from "react";
import { Context } from "../../../Context";
import { useLocation } from "react-router-dom";

/**
 * Sidebar Component
 *
 * @param {Object} props
 * @param {Array} props.navItems - Array of objects { id, icon, label }
 * @param {string} props.activeTab - Current active tab ID
 * @param {function} props.onTabChange - Callback function when a tab is clicked
 * @param {string} props.logoText - Text for the logo (default: TiffinAI)
 * @param {string} props.subtitle - Subtitle text (default: Provider Portal)
 * @param {React.ReactNode} props.bottomAddon - Optional content at the bottom
 */
const Sidebar = ({
  navItems = [],
  activeTab = "",
  onTabChange = () => {},
  logoText = "TiffinAI",
  subtitle = "Provider Portal",
  bottomAddon = null,
  className = "",
}) => {
  const { isOnline, setIsOnline } = useContext(Context);
  const location = useLocation();
  const filteredNavItems = navItems.filter((item) => item.id !== "availability");

  // Mobile drawer state
  const [isOpen, setIsOpen] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-surface/80 backdrop-blur-md rounded-xl text-on-surface border border-outline-variant/30 shadow-sm"
      >
        <span className="material-symbols-outlined">menu</span>
      </button>

      {/* Backdrop overlay for mobile */}
      {isOpen && <div className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setIsOpen(false)} />}

      {/* Sidebar Navigation */}
      <aside
        className={`
        fixed top-0 left-0 h-screen w-[280px] z-50 flex flex-col py-8 overflow-y-auto
        bg-surface-container-lowest/50 backdrop-blur-3xl border-r border-surface-dim/40 shadow-[10px_0_30px_rgba(142,78,20,0.02)]
        transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        ${className}
      `}
      >
        {/* Close Button Mobile */}
        <button
          onClick={() => setIsOpen(false)}
          className="lg:hidden absolute top-6 right-6 p-2 text-on-surface-variant hover:bg-surface-variant rounded-full"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {/* Logo Section */}
        <div className="px-8 pb-12 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-white text-xl font-light">local_dining</span>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-on-surface font-headline">{logoText}</h1>
            {subtitle && <p className="text-[10px] uppercase tracking-widest text-on-surface-variant/60 font-bold mt-0.5">{subtitle}</p>}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 space-y-2">
          {filteredNavItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <div
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`group w-full flex items-center px-4 py-3.5 rounded-2xl transition-all duration-300 cursor-pointer font-label ${
                  isActive
                    ? "bg-primary/10 text-primary font-bold shadow-inner border border-primary/10"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-semibold"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`material-symbols-outlined text-[22px] transition-transform duration-300 group-hover:scale-110 ${isActive ? "font-medium text-primary" : "font-light"}`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-sm tracking-wide">{item.label}</span>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Online/Offline Toggle for Provider Portal */}
        {subtitle === "Provider Portal" && (
          <div className="mx-6 mb-6 mt-4 p-5 bg-surface-container-high/50 backdrop-blur-md rounded-3xl border border-surface-dim/30 relative overflow-hidden group hover:border-primary/20 transition-colors">
            {/* Subtle glow effect behind the toggle card */}
            <div
              className={`absolute -right-10 -bottom-10 w-32 h-32 rounded-full blur-3xl transition-colors duration-500 pointer-events-none ${isOnline ? "bg-emerald-500/20" : "bg-rose-500/10"}`}
            ></div>

            <div className="flex items-center justify-between relative z-10 mb-4">
              <span className="text-sm font-black font-headline text-on-surface">Kitchen Status</span>
              <span
                className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border transition-colors ${isOnline ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-rose-50 text-rose-700 border-rose-200"}`}
              >
                {isOnline ? "Online" : "Offline"}
              </span>
            </div>

            <div className="flex items-center justify-between relative z-10">
              <span className="text-xs font-bold text-on-surface-variant/80">{isOnline ? "Accepting Orders" : "Not Accepting"}</span>
              <label className="relative inline-flex items-center cursor-pointer group-hover:scale-105 transition-transform">
                <input type="checkbox" checked={isOnline || false} onChange={(e) => setIsOnline(e.target.checked)} className="sr-only peer" />
                <div className={`w-11 h-6 rounded-full peer-focus:outline-none transition-colors ${isOnline ? "bg-emerald-500" : "bg-surface-dim"}`}>
                  <div
                    className={`absolute top-[2px] left-[2px] bg-white border-gray-300 border rounded-full h-5 w-5 transition-transform shadow-sm ${isOnline ? "translate-x-full border-white" : ""}`}
                  ></div>
                </div>
              </label>
            </div>
          </div>
        )}

        {/* Bottom Section / CTA */}
        {bottomAddon && <div className="px-6 mt-auto">{bottomAddon}</div>}
      </aside>
    </>
  );
};

export default Sidebar;
