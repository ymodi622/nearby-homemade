import { memo, useState } from "react";
import Sidebar from "../../components/layout/sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";

const ACTIVE_SUBS = [
  {
    id: "SUB-9081",
    customer: "Rahul Kapoor",
    email: "rahul.k@gmail.com",
    plan: "Weekly Homestyle Thali",
    price: "₹120/meal",
    startDate: "May 20, 2026",
    endDate: "June 20, 2026",
    mealsRemaining: 18,
    mealsTotal: 30,
    status: "Active",
    avatarBg: "bg-primary-container/30 text-primary",
    initials: "RK",
  },
  {
    id: "SUB-4102",
    customer: "Sanya Malhotra",
    email: "sanya.m@yahoo.com",
    plan: "Low-Carb Health Bowl",
    price: "₹180/meal",
    startDate: "May 15, 2026",
    endDate: "June 15, 2026",
    mealsRemaining: 8,
    mealsTotal: 20,
    status: "Expiring Soon",
    avatarBg: "bg-surface-container-high text-on-surface",
    initials: "SM",
  },
  {
    id: "SUB-2289",
    customer: "Arun Varma",
    email: "arun.v@outlook.com",
    plan: "Standard Homestyle Thali",
    price: "₹120/meal",
    startDate: "May 1, 2026",
    endDate: "May 31, 2026",
    mealsRemaining: 2,
    mealsTotal: 10,
    status: "Active",
    avatarBg: "bg-secondary/10 text-secondary",
    initials: "AV",
  },
];

const PAST_SUBS = [
  {
    id: "SUB-1102",
    customer: "Priya Sharma",
    email: "priya.s@gmail.com",
    plan: "Weekly Homestyle Thali",
    price: "₹120/meal",
    startDate: "April 1, 2026",
    endDate: "May 1, 2026",
    status: "Completed",
    avatarBg: "bg-surface-container-high text-on-surface",
    initials: "PS",
  },
  {
    id: "SUB-0988",
    customer: "Vikram Singh",
    email: "vikram.s@live.com",
    plan: "Low-Carb Health Bowl",
    price: "₹180/meal",
    startDate: "March 15, 2026",
    endDate: "April 15, 2026",
    status: "Cancelled",
    avatarBg: "bg-error/10 text-error",
    initials: "VS",
  },
];

const Subscriptions = () => {
  const navigate = useNavigate();
  const [subTab, setSubTab] = useState("active"); // 'active' | 'past'

  const list = subTab === "active" ? ACTIVE_SUBS : PAST_SUBS;

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <Sidebar navItems={PROVIDER_NAV_ITEMS} activeTab="subscriptions" onTabChange={(id) => handleProviderTabChange(navigate, id)} />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pt-12 lg:pt-0">
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Active <span className="italic font-serif text-secondary">Subscriptions</span>
              </h1>
              <p className="text-on-surface-variant font-body text-lg">Monitor your active customers and historical plans.</p>
            </div>
          </header>

          {/* Segmented Control / Tabs */}
          <div className="flex overflow-x-auto no-scrollbar gap-2 mb-10 pb-2">
            <button
              onClick={() => setSubTab("active")}
              className={`px-8 py-3.5 rounded-full text-sm font-bold capitalize transition-all duration-300 whitespace-nowrap ${
                subTab === "active"
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                  : "bg-surface-container-high/50 text-on-surface-variant hover:bg-surface-container hover:text-on-surface border border-outline-variant/20"
              }`}
            >
              Active Subscriptions ({ACTIVE_SUBS.length})
            </button>
            <button
              onClick={() => setSubTab("past")}
              className={`px-8 py-3.5 rounded-full text-sm font-bold capitalize transition-all duration-300 whitespace-nowrap ${
                subTab === "past"
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                  : "bg-surface-container-high/50 text-on-surface-variant hover:bg-surface-container hover:text-on-surface border border-outline-variant/20"
              }`}
            >
              Past Subscriptions ({PAST_SUBS.length})
            </button>
          </div>

          {/* Grid Lists */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {list.map((sub) => (
              <div
                key={sub.id}
                className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-[0_20px_40px_rgba(142,78,20,0.03)] border border-white hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`h-14 w-14 rounded-2xl ${sub.avatarBg} flex items-center justify-center font-black text-sm shadow-inner group-hover:scale-110 transition-transform`}
                      >
                        {sub.initials}
                      </div>
                      <div>
                        <h3 className="font-bold font-headline text-lg text-on-surface leading-tight">{sub.customer}</h3>
                        <p className="text-xs text-on-surface-variant font-body">{sub.email}</p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border ${
                        sub.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : sub.status === "Expiring Soon"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : sub.status === "Completed"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-rose-50 text-rose-700 border-rose-200"
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-outline-variant/20 mb-6">
                    <div className="flex justify-between text-xs">
                      <span className="font-black text-on-surface-variant/70 uppercase tracking-widest text-[10px]">Plan</span>
                      <span className="font-bold text-on-surface">{sub.plan}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="font-black text-on-surface-variant/70 uppercase tracking-widest text-[10px]">Rate</span>
                      <span className="font-bold text-on-surface">{sub.price}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="font-black text-on-surface-variant/70 uppercase tracking-widest text-[10px]">Duration</span>
                      <span className="font-bold text-on-surface">
                        {sub.startDate} - {sub.endDate}
                      </span>
                    </div>

                    {sub.mealsRemaining !== undefined && (
                      <div className="pt-4 border-t border-outline-variant/20 mt-4">
                        <div className="flex justify-between text-[10px] mb-2 font-black uppercase tracking-widest">
                          <span className="text-on-surface-variant/70">Meals Delivered</span>
                          <span className="text-primary">
                            {sub.mealsTotal - sub.mealsRemaining} / {sub.mealsTotal}
                          </span>
                        </div>
                        <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden shadow-inner">
                          <div
                            className="h-full bg-primary rounded-full relative"
                            style={{ width: `${((sub.mealsTotal - sub.mealsRemaining) / sub.mealsTotal) * 100}%` }}
                          >
                            <div className="absolute inset-0 bg-white/20 w-1/2 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 pt-6 border-t border-outline-variant/20">
                  <button className="flex-1 py-3.5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-bold text-xs hover:bg-primary/10 hover:border-primary/20 hover:text-primary transition-all shadow-sm">
                    Contact Customer
                  </button>
                  <button className="py-3.5 px-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-bold text-xs hover:bg-surface-container transition-all shadow-sm">
                    <span className="material-symbols-outlined text-sm">more_horiz</span>
                  </button>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
};

export default memo(Subscriptions);
