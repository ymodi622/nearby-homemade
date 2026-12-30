import { memo, useState } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/sidebar/Sidebar";
import constants from "../../helpers/constants";
import { handleProviderTabChange, PROVIDER_NAV_ITEMS } from "../../helpers/providerNav";
import { queryKeys, useApiQuery } from "../../helpers/queries";

function formatInr(paise) {
  return `₹${Math.round((Number(paise) || 0) / 100).toLocaleString("en-IN")}`;
}

function getInitials(name) {
  return String(name || "S")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

function formatStatus(status) {
  return String(status || "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const Subscriptions = () => {
  const navigate = useNavigate();
  const [subTab, setSubTab] = useState("active"); // 'active' | 'past'

  const { data, isLoading } = useApiQuery(
    queryKeys.providerSubscriptions(subTab),
    "/provider/subscriptions",
    { params: { status: subTab } }
  );

  const list = data?.subscriptions ?? [];
  const counts = data?.counts ?? { active: 0, past: 0 };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-texture-stardust mix-blend-overlay"></div>
      </div>

      <Sidebar
        navItems={PROVIDER_NAV_ITEMS}
        activeTab="subscriptions"
        onTabChange={(id) => handleProviderTabChange(navigate, id)}
      />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pt-12 lg:pt-0">
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Kitchen <span className="italic font-serif text-secondary">Subscriptions</span>
              </h1>
              <p className="text-on-surface-variant font-body text-lg">
                Track active recurring subscribers, 3-day trials, and completed plans.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(constants.route.providerOrders)}
              className="px-5 py-3 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:opacity-90 self-start md:self-auto"
            >
              View Daily Prep Sheet
            </button>
          </header>

          {/* Segmented Control / Tabs */}
          <div className="flex overflow-x-auto no-scrollbar gap-2 mb-10 pb-2">
            <button
              type="button"
              onClick={() => setSubTab("active")}
              className={`px-8 py-3.5 rounded-full text-sm font-bold capitalize transition-all duration-300 whitespace-nowrap ${
                subTab === "active"
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                  : "bg-surface-container-high/50 text-on-surface-variant hover:bg-surface-container hover:text-on-surface border border-outline-variant/20"
              }`}
            >
              Active Subscriptions ({counts.active})
            </button>
            <button
              type="button"
              onClick={() => setSubTab("past")}
              className={`px-8 py-3.5 rounded-full text-sm font-bold capitalize transition-all duration-300 whitespace-nowrap ${
                subTab === "past"
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                  : "bg-surface-container-high/50 text-on-surface-variant hover:bg-surface-container hover:text-on-surface border border-outline-variant/20"
              }`}
            >
              Past Subscriptions ({counts.past})
            </button>
          </div>

          {isLoading ? (
            <p className="text-sm text-on-surface-variant">Loading subscriptions...</p>
          ) : list.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-12 text-center border border-white">
              <span className="material-symbols-outlined text-5xl text-outline mb-3">calendar_month</span>
              <h2 className="text-xl font-bold font-headline">
                No {subTab === "active" ? "active" : "past"} subscriptions yet
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Subscribers who purchase your trial or monthly plans will appear here automatically.
              </p>
            </div>
          ) : (
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {list.map((sub) => {
                const pct =
                  sub.totalMealsBooked > 0
                    ? Math.min(100, Math.round((sub.mealsConsumed / sub.totalMealsBooked) * 100))
                    : 0;
                const expiringSoon = sub.status === "active" && sub.mealsRemaining <= 3;

                return (
                  <div
                    key={sub.id}
                    className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-[0_20px_40px_rgba(142,78,20,0.03)] border border-white hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-6">
                        <div className="flex items-center gap-4">
                          <div className="h-14 w-14 rounded-2xl bg-primary-container/30 text-primary flex items-center justify-center font-black text-sm shadow-inner">
                            {getInitials(sub.customer?.fullName)}
                          </div>
                          <div>
                            <h3 className="font-bold font-headline text-lg text-on-surface leading-tight">
                              {sub.customer?.fullName || "Subscriber"}
                            </h3>
                            <p className="text-xs text-on-surface-variant font-body">
                              {sub.customer?.maskedPhone || "Masked phone"}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border ${
                            expiringSoon
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : sub.status === "active"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : sub.status === "paused"
                                  ? "bg-amber-50 text-amber-800 border-amber-200"
                                  : sub.status === "completed"
                                    ? "bg-blue-50 text-blue-700 border-blue-200"
                                    : "bg-rose-50 text-rose-700 border-rose-200"
                          }`}
                        >
                          {expiringSoon ? "Expiring Soon" : formatStatus(sub.status)}
                        </span>
                      </div>

                      <div className="space-y-3.5 pt-6 border-t border-outline-variant/20 mb-6">
                        <div className="flex justify-between text-xs gap-2">
                          <span className="font-black text-on-surface-variant/70 uppercase tracking-widest text-[10px]">
                            Plan
                          </span>
                          <span className="font-bold text-on-surface text-right">
                            {sub.plan?.title || "Tiffin Plan"} {sub.isTrial ? "(Trial)" : ""}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="font-black text-on-surface-variant/70 uppercase tracking-widest text-[10px]">
                            Slot & Qty
                          </span>
                          <span className="font-bold text-on-surface capitalize">
                            {sub.mealSlot} · {sub.quantity} box{sub.quantity > 1 ? "es" : ""}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="font-black text-on-surface-variant/70 uppercase tracking-widest text-[10px]">
                            Rate
                          </span>
                          <span className="font-bold text-on-surface">{formatInr(sub.unitPricePaise)}/meal</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="font-black text-on-surface-variant/70 uppercase tracking-widest text-[10px]">
                            Duration
                          </span>
                          <span className="font-bold text-on-surface">
                            {sub.startDate} → {sub.currentEndDate}
                          </span>
                        </div>

                        <div className="pt-4 border-t border-outline-variant/20 mt-4">
                          <div className="flex justify-between text-[10px] mb-2 font-black uppercase tracking-widest">
                            <span className="text-on-surface-variant/70">Meals Delivered</span>
                            <span className="text-primary">
                              {sub.mealsConsumed} / {sub.totalMealsBooked} ({sub.mealsRemaining} left)
                            </span>
                          </div>
                          <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden shadow-inner">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-outline-variant/20">
                      <button
                        type="button"
                        onClick={() => navigate(constants.route.providerOrders)}
                        className="flex-1 py-3 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 text-on-surface font-bold text-xs hover:bg-primary/10 hover:border-primary/20 hover:text-primary transition-all shadow-sm"
                      >
                        Open in Prep Sheet
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default memo(Subscriptions);
