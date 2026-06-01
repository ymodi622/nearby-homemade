import { memo, useState, useContext } from "react";
import Sidebar from "../../components/layout/sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import { Context } from "../../Context";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";

const STATS = [
  {
    icon: "shopping_bag",
    iconBg: "bg-primary-container/20",
    iconColor: "text-primary",
    badge: "+12%",
    badgeColor: "text-emerald-700 bg-emerald-100",
    label: "Total Orders",
    value: "1,284",
    prefix: null,
  },
  {
    icon: "calendar_today",
    iconBg: "bg-secondary-container/20",
    iconColor: "text-secondary",
    badge: "+4 new",
    badgeColor: "text-secondary bg-secondary-container",
    label: "Active Subs",
    value: "86",
    prefix: null,
  },
  {
    icon: "payments",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    badge: null,
    badgeColor: "",
    label: "Monthly Earnings",
    value: "42,500",
    prefix: "₹",
  },
  {
    icon: "star",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    badge: null,
    badgeColor: "",
    iconFill: true,
    label: "Average Rating",
    value: "4.8",
    prefix: null,
  },
];

const ORDERS = [
  {
    initials: "RK",
    avatarBg: "bg-primary-container/30",
    avatarText: "text-primary",
    name: "Rahul Kapoor",
    plan: "Weekly Homestyle",
    statusLabel: "Preparing",
    statusColor: "bg-secondary/10 text-secondary",
  },
  {
    initials: "SM",
    avatarBg: "bg-secondary-container/30",
    avatarText: "text-secondary",
    name: "Sanya Malhotra",
    plan: "Monthly Keto",
    statusLabel: "Scheduled",
    statusColor: "bg-surface-dim text-on-surface-variant",
  },
  {
    initials: "AV",
    avatarBg: "bg-amber-100",
    avatarText: "text-amber-700",
    name: "Arun Varma",
    plan: "Daily Lunch",
    statusLabel: "Out for Delivery",
    statusColor: "bg-primary/10 text-primary",
  },
];

const MENU_PLANS = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000",
    price: "₹120/meal",
    name: "Standard Homestyle Thali",
    desc: "3 Sabzi, Dal, Rice, 4 Roti, Salad & Pickle.",
    tags: [
      { label: "High Protein", color: "bg-secondary/10 text-secondary border border-secondary/20" },
      { label: "Veg", color: "bg-surface-container-high text-on-surface-variant border border-outline/20" },
    ],
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000",
    price: "₹180/meal",
    name: "Low-Carb Health Bowl",
    desc: "Quinoa or Millet based healthy meals with steamed veggies.",
    tags: [
      { label: "Keto", color: "bg-secondary/10 text-secondary border border-secondary/20" },
      { label: "Gluten Free", color: "bg-secondary/10 text-secondary border border-secondary/20" },
    ],
  },
];

const INSIGHTS = [
  { label: "Spice Consistency", pct: 92, barColor: "bg-primary", badgeLabel: "EXCELLENT", badgeColor: "text-primary" },
  { label: "Oil Content", pct: 78, barColor: "bg-primary-container", badgeLabel: "GOOD", badgeColor: "text-amber-600" },
  { label: "Portion Size", pct: 85, barColor: "bg-secondary", badgeLabel: "IDEAL", badgeColor: "text-secondary" },
];

const RATER_AVATARS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100",
];

const ProviderOverview = () => {
  const navigate = useNavigate();
  const { isOnline } = useContext(Context);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <Sidebar navItems={PROVIDER_NAV_ITEMS} activeTab="overview" onTabChange={(id) => handleProviderTabChange(navigate, id)} />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="pt-12 lg:pt-0">
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Kitchen <span className="italic font-serif text-primary">Overview</span>
              </h1>
              <p className="text-on-surface-variant font-body text-lg">
                Welcome back, Chef Amara. Your kitchen is currently{" "}
                <span className={`font-black ${isOnline ? "text-emerald-600" : "text-rose-600"}`}>{isOnline ? "Online" : "Offline"}</span>.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-md border border-white flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors shadow-sm relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-3 right-3 w-2 h-2 bg-error rounded-full animate-pulse"></span>
              </button>
              <div
                onClick={() => navigate(constants.route.providerProfile)}
                className="h-12 w-12 rounded-2xl overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors shadow-sm"
              >
                <img
                  className="w-full h-full object-cover"
                  alt="Chef Amara"
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=150"
                />
              </div>
            </div>
          </header>

          {/* Stats Bento Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/70 backdrop-blur-xl p-8 rounded-[2rem] shadow-[0_20px_40px_rgba(142,78,20,0.03)] border border-white/60 group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 ${stat.iconBg} rounded-2xl shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                    <span
                      className={`material-symbols-outlined ${stat.iconColor} text-2xl`}
                      style={stat.iconFill ? { fontVariationSettings: "'FILL' 1" } : {}}
                    >
                      {stat.icon}
                    </span>
                  </div>
                  {stat.badge && (
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${stat.badgeColor}`}>{stat.badge}</span>
                  )}
                </div>
                <div>
                  <p className="text-[10px] font-black text-on-surface-variant/70 uppercase tracking-widest mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-1">
                    {stat.prefix && <span className="text-xl font-bold text-primary font-headline">{stat.prefix}</span>}
                    <p className="text-4xl font-black text-on-surface font-headline tracking-tighter">{stat.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Content Bento */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Left Column (2/3 width) */}
            <div className="xl:col-span-2 space-y-8">
              {/* Recent Orders */}
              <section className="bg-surface-container-lowest/80 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-10 border border-outline-variant/30 shadow-[0_20px_40px_rgba(142,78,20,0.03)]">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold font-headline flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-xl">receipt_long</span>
                    Recent Orders
                  </h3>
                  <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">View All</button>
                </div>
                <div className="space-y-4">
                  {ORDERS.map((order) => (
                    <div
                      key={order.name}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white/60 rounded-[1.5rem] hover:bg-white hover:shadow-md transition-all duration-300 border border-white group"
                    >
                      <div className="flex items-center gap-4 mb-4 sm:mb-0">
                        <div
                          className={`h-12 w-12 rounded-[1rem] ${order.avatarBg} flex items-center justify-center font-black ${order.avatarText} text-sm group-hover:scale-110 transition-transform shadow-inner`}
                        >
                          {order.initials}
                        </div>
                        <div>
                          <p className="font-bold text-on-surface">{order.name}</p>
                          <p className="text-xs text-on-surface-variant">{order.plan}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                        <span className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${order.statusColor}`}>
                          {order.statusLabel}
                        </span>
                        <button className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors">
                          <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Active Menu Plans */}
              <section>
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold font-headline flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary bg-secondary/10 p-2 rounded-xl">restaurant_menu</span>
                    Active Menu Plans
                  </h3>
                  <button
                    onClick={() => navigate(constants.route.createPlan)}
                    className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                    New Plan
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {MENU_PLANS.map((plan) => (
                    <div
                      key={plan.id}
                      className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] overflow-hidden shadow-[0_20px_40px_rgba(142,78,20,0.04)] border border-white group"
                    >
                      <div className="h-40 relative overflow-hidden">
                        <img
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          alt={plan.name}
                          src={plan.img}
                        />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full font-black text-primary text-sm shadow-sm">
                          {plan.price}
                        </div>
                      </div>
                      <div className="p-8">
                        <h4 className="font-bold text-xl font-headline mb-2">{plan.name}</h4>
                        <p className="text-sm text-on-surface-variant line-clamp-2 mb-6 font-body">{plan.desc}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {plan.tags.map((tag) => (
                            <span key={tag.label} className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${tag.color}`}>
                              {tag.label}
                            </span>
                          ))}
                        </div>
                        <div className="flex justify-end pt-4 border-t border-outline-variant/20">
                          <button className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">edit</span> Edit Plan
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column (1/3 width) */}
            <div className="space-y-8">
              {/* Consistency Insights */}
              <section className="bg-primary-container/30 backdrop-blur-xl border border-primary/10 rounded-[2.5rem] p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

                <h3 className="text-xl font-bold font-headline mb-8 flex items-center gap-3 relative z-10">
                  <span className="material-symbols-outlined text-primary bg-white/50 p-2 rounded-xl shadow-sm">analytics</span>
                  Consistency Score
                </h3>

                <div className="space-y-8 relative z-10">
                  {INSIGHTS.map((ins) => (
                    <div key={ins.label}>
                      <div className="flex justify-between items-end mb-3">
                        <p className="text-sm font-bold">{ins.label}</p>
                        <p className={`text-[10px] font-black uppercase tracking-widest ${ins.badgeColor}`}>{ins.badgeLabel}</p>
                      </div>
                      <div className="w-full h-3 bg-white/40 rounded-full overflow-hidden shadow-inner">
                        <div className={`h-full ${ins.barColor} rounded-full relative`} style={{ width: `${ins.pct}%` }}>
                          <div className="absolute inset-0 bg-white/20 w-1/2 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-primary/10 relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 mb-3">Recent Reviewers</p>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      {RATER_AVATARS.map((src, i) => (
                        <div key={i} className="h-10 w-10 rounded-full border-2 border-surface overflow-hidden shadow-sm">
                          <img className="w-full h-full object-cover" alt="Rater" src={src} />
                        </div>
                      ))}
                      <div className="h-10 w-10 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-[10px] font-black text-on-surface-variant shadow-sm z-10 relative">
                        +24
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Chef's Tip Card */}
              <section className="bg-secondary text-white p-8 rounded-[2.5rem] relative overflow-hidden shadow-xl shadow-secondary/20 hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary-container/40 rounded-full blur-xl pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                    <span className="material-symbols-outlined text-2xl">lightbulb</span>
                  </div>
                  <h4 className="font-bold text-2xl font-headline mb-3">Chef's Tip!</h4>
                  <p className="text-sm leading-relaxed text-white/90 font-body mb-8">
                    Adding a complimentary 'pickle of the week' has increased provider ratings by 15% in your area.
                  </p>
                  <button className="w-full bg-white text-secondary py-3.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-surface-container-lowest transition-colors shadow-lg">
                    Update Menu
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default memo(ProviderOverview);
