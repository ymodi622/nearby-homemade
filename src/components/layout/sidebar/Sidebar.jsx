import React, { useContext } from 'react';
import { Context } from '../../../Context';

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
  const { isOnline, setIsOnline } = useContext(Context);
  const filteredNavItems = navItems.filter(item => item.id !== 'availability');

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
        {filteredNavItems.map((item) => {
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

      {/* Online/Offline Toggle for Provider Portal */}
      {subtitle === 'Provider Portal' && (
        <div className="mx-4 mb-4 p-4 bg-[#F2E8DF]/60 rounded-2xl flex flex-col gap-2 border border-[#8E4E14]/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8E4E14]">Kitchen Status</span>
            <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${isOnline ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-[11px] font-bold text-[#1E1B17]/70">
              {isOnline ? 'Accepting Orders' : 'Offline'}
            </span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isOnline || false}
                onChange={(e) => setIsOnline(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-[#1E1B17]/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
          </div>
        </div>
      )}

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