import { memo } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/sidebar/Sidebar";
import constants from "../../helpers/constants";
import MEDIA from "../../helpers/media";
import { handleProviderTabChange, PROVIDER_NAV_ITEMS } from "../../helpers/providerNav";
import {
  queryClient,
  queryKeys,
  useApiMutation,
  useApiQuery,
  useOrderEventStream,
} from "../../helpers/queries";

function formatInr(paise) {
  return Math.round((Number(paise) || 0) / 100).toLocaleString("en-IN");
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

const ProviderOverview = () => {
  const navigate = useNavigate();

  const { data, isLoading, error } = useApiQuery(queryKeys.providerOverview, "/provider/overview");

  useOrderEventStream("/provider/orders/stream", {
    enabled: Boolean(data?.provider?.id),
    onEvent: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.providerOverview });
    },
  });

  const toggleAcceptingMutation = useApiMutation("/provider/capacity", {
    method: "PATCH",
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.providerOverview });
      queryClient.invalidateQueries({ queryKey: queryKeys.providerMe });
    },
  });

  const provider = data?.provider;
  const stats = data?.stats ?? {
    totalOrders: 0,
    todayOrdersCount: 0,
    todayLunchBoxes: 0,
    todayDinnerBoxes: 0,
    activeSubscriptions: 0,
    monthlyEarningsPaise: 0,
    avgRating: 0,
    ratingCount: 0,
  };
  const recentOrders = data?.recentOrders ?? [];
  const activePlans = data?.activePlans ?? [];

  const isAccepting = Boolean(provider?.isAcceptingOrders);
  const structuredScores = provider?.structuredScores ?? {};

  const statCards = [
    {
      icon: "shopping_bag",
      iconBg: "bg-primary-container/20",
      iconColor: "text-primary",
      badge: `${stats.todayOrdersCount} today`,
      badgeColor: "text-emerald-700 bg-emerald-100",
      label: "Total Orders",
      value: stats.totalOrders.toLocaleString("en-IN"),
      prefix: null,
    },
    {
      icon: "calendar_today",
      iconBg: "bg-secondary-container/20",
      iconColor: "text-secondary",
      badge: `${stats.todayLunchBoxes}L · ${stats.todayDinnerBoxes}D`,
      badgeColor: "text-secondary bg-secondary-container/40",
      label: "Active Subs",
      value: String(stats.activeSubscriptions),
      prefix: null,
    },
    {
      icon: "payments",
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
      badge: "Net Payable",
      badgeColor: "text-primary bg-primary/10",
      label: "Monthly Earnings",
      value: formatInr(stats.monthlyEarningsPaise),
      prefix: "₹",
    },
    {
      icon: "star",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      badge: `${stats.ratingCount} reviews`,
      badgeColor: "text-amber-700 bg-amber-100",
      iconFill: true,
      label: "Average Rating",
      value: stats.ratingCount > 0 ? stats.avgRating.toFixed(1) : "New",
      prefix: null,
    },
  ];

  const insights = [
    {
      label: "Taste Consistency",
      pct: Math.round(((structuredScores.taste ?? 0) / 5) * 100),
      barColor: "bg-primary",
    },
    {
      label: "Oil & Hygiene",
      pct: Math.round(((structuredScores.hygiene ?? structuredScores.oil ?? 0) / 5) * 100),
      barColor: "bg-primary-container",
    },
    {
      label: "Portion & Punctuality",
      pct: Math.round(((structuredScores.portion ?? structuredScores.punctuality ?? 0) / 5) * 100),
      barColor: "bg-secondary",
    },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-texture-stardust mix-blend-overlay"></div>
      </div>

      <Sidebar
        navItems={PROVIDER_NAV_ITEMS}
        activeTab="overview"
        onTabChange={(id) => handleProviderTabChange(navigate, id)}
      />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="pt-12 lg:pt-0">
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Kitchen <span className="italic font-serif text-primary">Overview</span>
              </h1>
              <p className="text-on-surface-variant font-body text-lg">
                {provider?.kitchenName ? `${provider.kitchenName} is currently ` : "Your kitchen is currently "}
                <span className={`font-black ${isAccepting ? "text-emerald-600" : "text-rose-600"}`}>
                  {isAccepting ? "Accepting Orders" : "Paused / Offline"}
                </span>
                .
              </p>
            </div>
            <div className="flex items-center gap-3">
              {provider && (
                <button
                  type="button"
                  disabled={toggleAcceptingMutation.isPending}
                  onClick={() =>
                    toggleAcceptingMutation.mutate({
                      body: { isAcceptingOrders: !isAccepting },
                    })
                  }
                  className={`px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-widest border transition-all ${
                    isAccepting
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                      : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                  }`}
                >
                  {isAccepting ? "Go Offline" : "Go Online"}
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate(constants.route.providerOrders)}
                className="px-5 py-3 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:opacity-90"
              >
                Open Prep Sheet
              </button>
            </div>
          </header>

          {error && (
            <div className="mb-8 p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center justify-between gap-4">
              <p className="text-sm font-bold">
                {error.status === 404
                  ? "Complete your kitchen business details to unlock live overview metrics."
                  : error.message}
              </p>
              <button
                type="button"
                onClick={() => navigate(constants.route.businessDetails)}
                className="px-4 py-2 rounded-xl bg-amber-800 text-white text-xs font-bold"
              >
                Complete Profile
              </button>
            </div>
          )}

          {/* Stats Bento Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {statCards.map((stat) => (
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
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${stat.badgeColor}`}>
                      {stat.badge}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-[10px] font-black text-on-surface-variant/70 uppercase tracking-widest mb-1">
                    {stat.label}
                  </p>
                  <div className="flex items-baseline gap-1">
                    {stat.prefix && <span className="text-xl font-bold text-primary font-headline">{stat.prefix}</span>}
                    <p className="text-4xl font-black text-on-surface font-headline tracking-tighter">
                      {isLoading ? "—" : stat.value}
                    </p>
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
                    Recent Daily Orders
                  </h3>
                  <button
                    type="button"
                    onClick={() => navigate(constants.route.providerOrders)}
                    className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline"
                  >
                    Open Prep Sheet
                  </button>
                </div>

                {recentOrders.length === 0 ? (
                  <p className="text-sm text-on-surface-variant">
                    No daily orders generated yet. Once active subscribers pass cutoff, orders will appear here.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div
                        key={order.id}
                        onClick={() => navigate(constants.route.providerOrders)}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white/60 rounded-[1.5rem] hover:bg-white hover:shadow-md transition-all duration-300 border border-white cursor-pointer group"
                      >
                        <div className="flex items-center gap-4 mb-4 sm:mb-0">
                          <div className="h-12 w-12 rounded-[1rem] bg-primary-container/30 flex items-center justify-center font-black text-primary text-sm">
                            {getInitials(order.customerName)}
                          </div>
                          <div>
                            <p className="font-bold text-on-surface">
                              {order.customerName} · <span className="text-xs text-on-surface-variant">{order.orderCode}</span>
                            </p>
                            <p className="text-xs text-on-surface-variant capitalize">
                              {order.planTitle} · {order.mealSlot} ({order.deliveryDate}) · Qty {order.quantity}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                          <span className="text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest bg-primary/10 text-primary">
                            {formatStatus(order.status)}
                          </span>
                          <span className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Active Menu Plans */}
              <section>
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold font-headline flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary bg-secondary/10 p-2 rounded-xl">restaurant_menu</span>
                    Active Menu Plans
                  </h3>
                  <button
                    type="button"
                    onClick={() => navigate(constants.route.createPlan)}
                    className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                    New Plan
                  </button>
                </div>

                {activePlans.length === 0 ? (
                  <div className="bg-white/80 rounded-[2rem] p-8 border border-white text-center">
                    <p className="font-bold text-on-surface mb-2">No active meal plans yet</p>
                    <p className="text-xs text-on-surface-variant mb-4">
                      Create your first 3-day trial & monthly tiffin plan so nearby subscribers can discover your kitchen.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate(constants.route.createPlan)}
                      className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold"
                    >
                      Create Meal Plan
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activePlans.map((plan) => (
                      <div
                        key={plan.id}
                        className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] overflow-hidden shadow-[0_20px_40px_rgba(142,78,20,0.04)] border border-white group"
                      >
                        <div className="h-40 relative overflow-hidden">
                          <img
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            alt={plan.title}
                            src={plan.imageUrls?.[0] || MEDIA.THALI_NORTH}
                          />
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full font-black text-primary text-sm shadow-sm">
                            ₹{formatInr(plan.dailyPricePaise)}/meal
                          </div>
                        </div>
                        <div className="p-8">
                          <h4 className="font-bold text-xl font-headline mb-2">{plan.title}</h4>
                          <p className="text-sm text-on-surface-variant line-clamp-2 mb-4 font-body">
                            {plan.description || `${plan.cuisineType} · ${plan.mealSlot}`}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-6">
                            <span className="text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest bg-secondary/10 text-secondary border border-secondary/20">
                              {plan.dietType.replace("_", " ")}
                            </span>
                            {(plan.specialTags || []).slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest bg-surface-container-high text-on-surface-variant"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex justify-end pt-4 border-t border-outline-variant/20">
                            <button
                              type="button"
                              onClick={() => navigate(constants.route.menuManagement)}
                              className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-sm">edit</span> Manage Menu
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Right Column (1/3 width) */}
            <div className="space-y-8">
              {/* Consistency Insights */}
              <section className="bg-primary-container/30 backdrop-blur-xl border border-primary/10 rounded-[2.5rem] p-8 relative overflow-hidden">
                <h3 className="text-xl font-bold font-headline mb-6 flex items-center gap-3 relative z-10">
                  <span className="material-symbols-outlined text-primary bg-white/50 p-2 rounded-xl shadow-sm">analytics</span>
                  Quality Consistency
                </h3>

                {stats.ratingCount === 0 ? (
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Structured quality metrics (Taste, Oil, Hygiene, Portion, Punctuality) will appear here once your subscribers submit verified reviews.
                  </p>
                ) : (
                  <div className="space-y-6 relative z-10">
                    {insights.map((ins) => (
                      <div key={ins.label}>
                        <div className="flex justify-between items-end mb-2">
                          <p className="text-sm font-bold">{ins.label}</p>
                          <p className="text-[10px] font-black uppercase tracking-widest text-primary">{ins.pct}%</p>
                        </div>
                        <div className="w-full h-3 bg-white/40 rounded-full overflow-hidden shadow-inner">
                          <div className={`h-full ${ins.barColor} rounded-full`} style={{ width: `${ins.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Cutoff Schedule Card */}
              <section className="bg-secondary text-white p-8 rounded-[2.5rem] relative overflow-hidden shadow-xl shadow-secondary/20">
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-5 border border-white/20">
                    <span className="material-symbols-outlined text-2xl">schedule</span>
                  </div>
                  <h4 className="font-bold text-2xl font-headline mb-2">Daily Cutoff Schedule</h4>
                  <p className="text-sm leading-relaxed text-white/90 font-body mb-6">
                    Lunch locks at <strong>{provider?.lunchCutoffIst?.slice(0, 5) || "09:00"} IST</strong> · Dinner locks at{" "}
                    <strong>{provider?.dinnerCutoffIst?.slice(0, 5) || "16:00"} IST</strong>. Prep sheets auto-generate immediately after cutoff.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(constants.route.menuManagement)}
                    className="w-full bg-white text-secondary py-3.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-surface-container-lowest transition-colors shadow-lg"
                  >
                    Manage Rotating Menu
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
