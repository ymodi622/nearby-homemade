import { memo, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";

const navItems = [
  { label: "Discovery", icon: "travel_explore", route: constants.route.discovery },
  { label: "Orders", icon: "receipt_long", route: constants.route.myOrders },
  { label: "Notifications", icon: "notifications", route: "/notifications", badge: 3 },
  { label: "Reports", icon: "analytics", route: "/reports" },
  { label: "Settings", icon: "tune", route: "/settings" },
];

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex flex-col lg:flex-row">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:flex flex-col w-[280px] h-screen sticky top-0 z-40 bg-surface-container-lowest/50 backdrop-blur-3xl border-r border-surface-dim/40 shadow-[10px_0_30px_rgba(142,78,20,0.02)]">
        <div className="p-8 pb-12 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-white text-xl font-light">local_dining</span>
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-on-surface font-headline">TiffinAI</span>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.route);
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.route)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 font-label group ${
                  isActive
                    ? "bg-primary/10 text-primary font-bold shadow-inner border border-primary/10"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-semibold"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`material-symbols-outlined text-[22px] transition-transform duration-300 group-hover:scale-110 ${isActive ? "font-medium" : "font-light"}`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-sm tracking-wide">{item.label}</span>
                </div>
                {item.badge && <span className="bg-secondary text-on-secondary text-[10px] font-black px-2 py-0.5 rounded-full">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-6 mt-auto">
          <div className="bg-surface-container-high/50 p-4 rounded-3xl border border-surface-dim/30 flex items-center gap-3 cursor-pointer hover:bg-surface-container-high transition-colors">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_nIHqzzrrExFN7sFYur2hPhn3Hu2i5lMEyqDmC3XLAP-IS-CS96umqMNjxweo1bZ8x0rmO5559OxuBmQObAUxPKtQtRGNHIHe7yWS-CcIyVN7OiVVFgglRy3sHRAD7oyakwWRIzf43wMFYxvDWyRtkQzzwTTnyC93gyqC3r1RPTwtyzks_MoKQNwJLXTd4fdj0Va2lc244iGO88_XXKG2I0mqzb50pGo7Wtfjaa1t9pn87Bwd4ivpLl_TIGF9b_7A-GleK_ZeijGO"
              alt="Avatar"
              className="w-10 h-10 rounded-full object-cover border border-outline/20"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-on-surface truncate font-headline">Rahul S.</p>
              <p className="text-xs text-on-surface-variant truncate font-body">View Profile</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full relative z-10 lg:pl-10 lg:pr-16 pb-32 lg:pb-16 pt-6 lg:pt-12 min-h-screen">
        {/* Mobile Header */}
        <div
          className={`lg:hidden fixed top-0 left-0 right-0 z-30 px-6 py-4 transition-all duration-300 ${scrolled ? "bg-surface/80 backdrop-blur-xl border-b border-surface-dim/30 shadow-sm" : "bg-transparent"}`}
        >
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <span className="text-xl font-black tracking-tight text-on-surface font-headline">TiffinAI</span>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_nIHqzzrrExFN7sFYur2hPhn3Hu2i5lMEyqDmC3XLAP-IS-CS96umqMNjxweo1bZ8x0rmO5559OxuBmQObAUxPKtQtRGNHIHe7yWS-CcIyVN7OiVVFgglRy3sHRAD7oyakwWRIzf43wMFYxvDWyRtkQzzwTTnyC93gyqC3r1RPTwtyzks_MoKQNwJLXTd4fdj0Va2lc244iGO88_XXKG2I0mqzb50pGo7Wtfjaa1t9pn87Bwd4ivpLl_TIGF9b_7A-GleK_ZeijGO"
              alt="Avatar"
              className="w-8 h-8 rounded-full object-cover border border-outline/20 shadow-sm"
            />
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-16 lg:mt-0 px-4 sm:px-6 lg:px-0">{children}</div>
      </main>

      {/* Mobile Bottom Navigation (Dynamic Island Style) */}
      <nav className="lg:hidden fixed bottom-6 left-6 right-6 z-50">
        <div className="bg-inverse-surface/90 backdrop-blur-2xl rounded-[2rem] p-2 flex justify-between items-center shadow-[0_20px_40px_rgba(0,0,0,0.2)] border border-white/10">
          {navItems.map((item) => {
            const isActive = location.pathname.includes(item.route);
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.route)}
                className={`relative p-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive ? "bg-white text-inverse-surface shadow-md" : "text-inverse-on-surface/70 hover:text-white"
                }`}
              >
                <span className={`material-symbols-outlined text-2xl ${isActive ? "font-medium" : "font-light"}`}>{item.icon}</span>
                {item.badge && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-inverse-surface"></span>}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default memo(DashboardLayout);
