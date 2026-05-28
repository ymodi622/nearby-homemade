import React from 'react';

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
  activeTab = '',
  onTabChange = () => {},
  logoText = 'TiffinAI',
  subtitle = 'Provider Portal',
  bottomAddon = null,
  className = ''
}) => {
  return (
    <aside className={`h-screen w-64 fixed left-0 bg-[#FFF8F1] shadow-xl flex flex-col py-6 z-20 overflow-y-auto ${className}`}>
      {/* Logo Section */}
      <div className="px-6 mb-8">
        <h1 className="text-xl font-black text-[#8E4E14]">{logoText}</h1>
        {subtitle && (
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant/60 font-bold mt-1">
            {subtitle}
          </p>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-grow flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <div
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`mx-2 px-4 py-3 flex items-center gap-3 cursor-pointer transition-all duration-200 rounded-xl ${
                isActive
                  ? 'bg-[#F4A261] text-white shadow-md shadow-[#F4A261]/20 font-bold'
                  : 'text-[#1E1B17] hover:bg-[#F2E8DF] font-medium'
              }`}
            >
              {item.icon && (
                <span className="material-symbols-outlined text-[22px]">
                  {item.icon}
                </span>
              )}
              <span className="text-sm">{item.label}</span>
            </div>
          );
        })}
      </nav>

      {/* Bottom Section / CTA */}
      {bottomAddon && (
        <div className="px-4 mt-auto">
          {bottomAddon}
        </div>
      )}
    </aside>
  );
};

export default Sidebar;