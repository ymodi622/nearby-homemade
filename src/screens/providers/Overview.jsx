import { memo,  useState, useEffect } from 'react';
import Sidebar from '../../components/layout/sidebar/Sidebar';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';

function injectAssets() {
  if (!document.getElementById('manrope-font')) {
    const l = document.createElement('link');
    l.id = 'manrope-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap';
    document.head.appendChild(l);
  }
  if (!document.getElementById('material-icons')) {
    const l = document.createElement('link');
    l.id = 'material-icons'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap';
    document.head.appendChild(l);
  }
  if (!document.getElementById('tiffin-styles')) {
    const style = document.createElement('style');
    style.id = 'tiffin-styles';
    style.textContent = `
      body { font-family: 'Manrope', sans-serif; }
      .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
    `;
    document.head.appendChild(style);
  }
}



// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: 'overview',    icon: 'dashboard',        label: 'Overview' },
  { id: 'orders',      icon: 'receipt_long',     label: 'Orders' },
  { id: 'menu',        icon: 'restaurant_menu',  label: 'Menu Management' },
  { id: 'reviews',     icon: 'star',             label: 'Reviews' },
  { id: 'availability',icon: 'toggle_on',        label: 'Availability' },
];

const STATS = [
  {
    icon: 'shopping_bag', iconBg: 'bg-primary-container/10', iconColor: 'text-primary',
    badge: '+12%', badgeColor: 'text-secondary bg-secondary/10',
    label: 'Total Orders', value: '1,284', prefix: null,
  },
  {
    icon: 'calendar_today', iconBg: 'bg-secondary/10', iconColor: 'text-secondary',
    badge: '+4 new', badgeColor: 'text-secondary bg-secondary/10',
    label: 'Active Subs', value: '86', prefix: null,
  },
  {
    icon: 'payments', iconBg: 'bg-primary/10', iconColor: 'text-primary',
    badge: null, badgeColor: '',
    label: 'Monthly Earnings', value: '42,500', prefix: '₹',
  },
  {
    icon: 'star', iconBg: 'bg-amber-100', iconColor: 'text-amber-600',
    badge: null, badgeColor: '', iconFill: true,
    label: 'Average Rating', value: '4.8', prefix: null,
  },
];

const ORDERS = [
  {
    initials: 'RK', avatarBg: 'bg-primary-container/20', avatarText: 'text-primary',
    name: 'Rahul Kapoor', plan: 'Weekly Homestyle',
    statusLabel: 'Preparing', statusColor: 'bg-secondary-container/30 text-on-secondary-container',
  },
  {
    initials: 'SM', avatarBg: 'bg-secondary-container/20', avatarText: 'text-secondary',
    name: 'Sanya Malhotra', plan: 'Monthly Keto',
    statusLabel: 'Scheduled', statusColor: 'bg-surface-variant text-on-surface-variant',
  },
  {
    initials: 'AV', avatarBg: 'bg-amber-100', avatarText: 'text-amber-700',
    name: 'Arun Varma', plan: 'Daily Lunch',
    statusLabel: 'Out for Delivery', statusColor: 'bg-secondary-container/30 text-on-secondary-container',
  },
];

const MENU_PLANS = [
  {
    id: 1,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJX2ZjVvLyqHEleByC3JWGLtMDhM1YFxsCewqcNhK4lFM4uOIVuiaKVcKSs-UIhGZp1lKRf9DN8FtD8_wV6e2fwE8_Dss7I9dX4MZFuXk9p7Gft290PQRKc5AMyvMWsVE48tOD9bx4W5kBI5GhpNEklowRUlqjB5fu0TNlTjX4-nqv7dXk4Jh4z0B9ZrnCeQKbxXQSkCRY2dPI0y_cPOfYRxL1qHF23o-IjAwfVKod0hhTYC41wIKUaSMDGEkgVGKSwCghUx1eNMXk',
    price: '₹120/meal',
    name: 'Standard Homestyle Thali',
    desc: '3 Sabzi, Dal, Rice, 4 Roti, Salad & Pickle.',
    tags: [
      { label: 'High Protein', color: 'bg-secondary/10 text-secondary' },
      { label: 'Veg', color: 'bg-surface-variant text-on-surface-variant' },
    ],
  },
  {
    id: 2,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7HRga4d-1DQBD9Io3NIHxdfhXPeBYfzqDQYU6rWzMaD_MgGjjqNTLVg2ummOfT3bGhMM8iLh85NEh9v874sVh6m9_hP-R2LvbW7lYbuxbgsjmoLrTtNDHpoO1QEYS1ElCt2Rgj-FIOr9tR4J0hoj8iWClk-Hg2QWXJK9MSEbxR4w2fBTbYoKyoqY1JkN_NkvvvoPlvxG_eq50uUxCdqYSdR9NHW2Ky8R0T9ONjG0MMzEVCT23s_-ClQzASrqzBQiRr0f0FOjsok4K',
    price: '₹180/meal',
    name: 'Low-Carb Health Bowl',
    desc: 'Quinoa or Millet based healthy meals with steamed veggies.',
    tags: [
      { label: 'Keto', color: 'bg-secondary/10 text-secondary' },
      { label: 'Gluten Free', color: 'bg-secondary/10 text-secondary' },
    ],
  },
];

const INSIGHTS = [
  { label: 'Spice Consistency', pct: 92, barColor: 'bg-primary',           badgeLabel: 'EXCELLENT', badgeColor: 'text-secondary', note: '92% of users say spice levels are perfect.' },
  { label: 'Oil Content',       pct: 78, barColor: 'bg-primary-container', badgeLabel: 'GOOD',      badgeColor: 'text-amber-600', note: '78% of users satisfied with low-oil cooking.' },
  { label: 'Portion Size',      pct: 85, barColor: 'bg-secondary',         badgeLabel: 'IDEAL',     badgeColor: 'text-secondary', note: '85% feel portions are satisfying.' },
];

const RATER_AVATARS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA-RKb7bJMLO84KKe4OyD2kxAFESRNP38rZttuppDngNZwDyUmvFmN20uk1sLUoj1P7g1Z3rTcZ3PsRJCl-s799UD3HK_QTHXnc2g0J53KP2mBM2MxTM7qNvc_L7NUx51x-C91v9v6l-w5JORd-J5DU2tXLFNmHxDQ_f6fb4nZoaOHFR0p4mBF_zG3jd0oCBDyG-RL26rDOv3-EK9pMAfUTBTEDxSEfkbxnR_QK_dXESxnnd_gqdquYxrcdj2NqZs8jyGmxS_DgmTgt',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA0RlqLelnWKXo0tETgaPcC53U-yioTEgUb63CFj0xTEy8CTURYjJDYbsMpalerENxj_SmppnilTv5r2aegCTfWYfaQCfMgMovEbDT0eBykpoxG6WA2bN3v--pIpEUh0NhP6KoFcDTyUOn5-WwnG95dmUSlLbjCnJ7js84BzfPIPBVwxHvf_XEOYqDaRbpeerQMxNnhdFzoN3jZqT5yYx8RvVWeQfY9rjyzNazReAbpH-P8CLoz-CDvxxYW3QqXN9kYCCYwI55SLvNm',
];

// ─── Main Component ───────────────────────────────────────────────────────────

const ProviderDashboard = () => {
  const [activeNav, setActiveNav] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => { injectAssets(); }, []);

  return (
    <div className="bg-surface text-on-surface flex min-h-screen">

      {/* ── Sidebar ── */}
      <Sidebar 
        navItems={NAV_ITEMS}
        activeTab={activeNav}
        onTabChange={setActiveNav}
        bottomAddon={
          <button className="w-full bg-secondary text-on-secondary py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-transform">
            <span
              className="material-symbols-outlined text-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              fiber_manual_record
            </span>
            Go Online
          </button>
        }
      />

      {/* ── Main Content ── */}
      <main className="flex-grow ml-64 p-8">

        {/* Top Bar */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Kitchen Dashboard</h2>
            <p className="text-on-surface-variant font-medium">
              Welcome back, Chef Amara. Your kitchen is currently{' '}
              <span className="text-secondary font-bold">Online</span>.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full bg-surface-container-high text-on-surface-variant hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div 
              onClick={() => navigate(constants.route.providerProfile)}
              className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors"
            >
              <img
                className="w-full h-full object-cover"
                alt="Chef Amara"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD6d_g2pglsKuIoRUjNkM434B6auqSqhvgtCwYO0iRKW31aNO9j5dhcrn2gsYM4MORIzziZT5W5LeQLys-fXaGVYFMAgLDeU_r6m6j2xQW7yf82p03hrFf6Ei1njnhjJG5d_cza-mMOKgQVipRqLm46Wxy7ntW3zONq334mYu22UPnEdymD1ORvG2u4NlMYWJhtq3ejEloikfFG-7XwWQLtLZQkB0ucVmhdPLBQn47B8D5EtSFytnA6SlDHy5l3PUOoTdJU0TqT0yB"
              />
            </div>
          </div>
        </header>

        {/* Stats Bento */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_20px_40px_rgba(30,27,23,0.04)] flex flex-col justify-between"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 ${stat.iconBg} rounded-lg`}>
                  <span
                    className={`material-symbols-outlined ${stat.iconColor}`}
                    style={stat.iconFill ? { fontVariationSettings: "'FILL' 1" } : {}}
                  >
                    {stat.icon}
                  </span>
                </div>
                {stat.badge && (
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.badgeColor}`}>
                    {stat.badge}
                  </span>
                )}
              </div>
              <div>
                <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-wider mb-1">
                  {stat.label}
                </p>
                <div className="flex items-baseline gap-1">
                  {stat.prefix && <span className="text-lg font-bold text-primary">{stat.prefix}</span>}
                  <p className="text-3xl font-black text-on-surface">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">

            {/* Recent Orders */}
            <section className="bg-surface-container-low rounded-3xl p-8 overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-on-surface">Recent Orders</h3>
                <button className="text-sm font-bold text-primary hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-separate border-spacing-y-3">
                  <thead>
                    <tr className="text-on-surface-variant/50 text-xs uppercase tracking-widest font-bold">
                      <th className="pb-2 px-4">Customer</th>
                      <th className="pb-2 px-4">Plan Type</th>
                      <th className="pb-2 px-4">Status</th>
                      <th className="pb-2 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ORDERS.map((order) => (
                      <tr key={order.name} className="bg-surface-container-lowest rounded-xl overflow-hidden">
                        <td className="py-4 px-4 rounded-l-xl">
                          <div className="flex items-center gap-3">
                            <div
                              className={`h-8 w-8 rounded-full ${order.avatarBg} flex items-center justify-center font-bold ${order.avatarText} text-xs`}
                            >
                              {order.initials}
                            </div>
                            <span className="font-bold">{order.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm font-medium">{order.plan}</td>
                        <td className="py-4 px-4">
                          <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase ${order.statusColor}`}>
                            {order.statusLabel}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right rounded-r-xl">
                          <button className="text-primary-container p-2 rounded-lg hover:bg-primary-container/10 transition-colors">
                            <span className="material-symbols-outlined">arrow_forward_ios</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Menu Management */}
            <section>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-on-surface">Active Menu Plans</h3>
                <button className="flex items-center gap-1 bg-primary text-on-primary px-4 py-2 rounded-full text-sm font-bold shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-sm">add</span>
                  Add New Plan
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MENU_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
                  >
                    <div className="h-32 relative overflow-hidden">
                      <img
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        alt={plan.name}
                        src={plan.img}
                      />
                      <div className="absolute top-2 right-2 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full font-black text-primary text-xs">
                        {plan.price}
                      </div>
                    </div>
                    <div className="p-5">
                      <h4 className="font-bold text-lg mb-1">{plan.name}</h4>
                      <p className="text-sm text-on-surface-variant mb-4 line-clamp-1">{plan.desc}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex gap-1">
                          {plan.tags.map((tag) => (
                            <span
                              key={tag.label}
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${tag.color}`}
                            >
                              {tag.label}
                            </span>
                          ))}
                        </div>
                        <span className="material-symbols-outlined text-on-surface-variant/40 cursor-pointer hover:text-primary">
                          edit_square
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-8">

            {/* Consistency Insights */}
            <section className="bg-[#F2E8DF] rounded-3xl p-6">
              <h3 className="text-lg font-bold text-on-surface mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">analytics</span>
                Consistency Insights
              </h3>
              <div className="space-y-6">
                {INSIGHTS.map((ins) => (
                  <div key={ins.label}>
                    <div className="flex justify-between items-end mb-2">
                      <p className="text-sm font-bold">{ins.label}</p>
                      <p className={`text-xs font-black ${ins.badgeColor}`}>{ins.badgeLabel}</p>
                    </div>
                    <div className="w-full h-2 bg-surface/50 rounded-full overflow-hidden">
                      <div className={`h-full ${ins.barColor}`} style={{ width: `${ins.pct}%` }} />
                    </div>
                    <p className="text-[10px] text-on-surface-variant/70 mt-1 italic">{ins.note}</p>
                  </div>
                ))}
              </div>

              {/* Recent Raters */}
              <div className="mt-8 pt-6 border-t border-on-surface/5">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {RATER_AVATARS.map((src, i) => (
                      <div key={i} className="h-8 w-8 rounded-full border-2 border-surface overflow-hidden">
                        <img className="w-full h-full object-cover" alt="Rater" src={src} />
                      </div>
                    ))}
                    <div className="h-8 w-8 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-[10px] font-bold text-on-surface-variant">
                      +24
                    </div>
                  </div>
                  <p className="text-xs font-medium text-on-surface-variant">Recently rated your kitchen</p>
                </div>
              </div>
            </section>

            {/* Chef's Tip Card */}
            <section className="bg-primary-container p-6 rounded-3xl text-on-primary-container relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="font-bold text-lg mb-2">Chef's Tip!</h4>
                <p className="text-sm leading-relaxed opacity-90 mb-4">
                  Adding a complimentary 'pickle of the week' has increased provider ratings by 15% in your area.
                </p>
                <button className="bg-on-primary-container text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:opacity-90 transition-all">
                  Try it out
                </button>
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/20 rounded-full blur-xl" />
              <div className="absolute -top-6 -left-6 w-20 h-20 bg-primary/20 rounded-full blur-xl" />
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-[#1E1B17]/10 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <h5 className="text-xl font-bold text-[#8E4E14]">TiffinAI</h5>
            <p className="text-[#1E1B17]/70 text-sm mt-1">© 2024 TiffinAI. Handcrafted with love.</p>
          </div>
          <div className="flex gap-8">
            {['Privacy Policy', 'Terms of Service', 'Help Center'].map((item) => (
              <a key={item} className="text-[#1E1B17]/70 text-sm hover:text-[#8E4E14] transition-colors" href="#">
                {item}
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
export default memo(ProviderDashboard);
