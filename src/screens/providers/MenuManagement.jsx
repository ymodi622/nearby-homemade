import { memo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/sidebar/Sidebar";
import constants from "../../helpers/constants";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";
import { apiClient, queryClient, queryKeys, useApiQuery } from "../../helpers/queries";

const FALLBACK_PLAN_IMG = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000";

const MenuManagement = () => {
  const navigate = useNavigate();

  const { data: plansData, isLoading: isPlansLoading, error: plansError } = useApiQuery(
    queryKeys.providerPlans,
    "/provider/plans"
  );
  const { data: providerData } = useApiQuery(queryKeys.providerMe, "/provider/me");

  const plans = plansData?.plans || [];
  const provider = providerData?.provider;
  const holidays = providerData?.holidays || [];

  const [lunchCapacity, setLunchCapacity] = useState(30);
  const [dinnerCapacity, setDinnerCapacity] = useState(30);
  const [lunchCutoffIst, setLunchCutoffIst] = useState("09:00");
  const [dinnerCutoffIst, setDinnerCutoffIst] = useState("16:00");
  const [isAcceptingOrders, setIsAcceptingOrders] = useState(false);

  const [holidayDate, setHolidayDate] = useState("");
  const [holidaySlot, setHolidaySlot] = useState("both");
  const [holidayReason, setHolidayReason] = useState("");

  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [isUpdatingCapacity, setIsUpdatingCapacity] = useState(false);

  useEffect(() => {
    if (!provider) return;
    setLunchCapacity(provider.lunchCapacity ?? 30);
    setDinnerCapacity(provider.dinnerCapacity ?? 30);
    setLunchCutoffIst((provider.lunchCutoffIst || "09:00:00").slice(0, 5));
    setDinnerCutoffIst((provider.dinnerCutoffIst || "16:00:00").slice(0, 5));
    setIsAcceptingOrders(Boolean(provider.isAcceptingOrders));
  }, [provider]);

  const handleTogglePlanActive = async (plan) => {
    setFeedback({ type: "", text: "" });
    try {
      await apiClient.patch(`/provider/plans/${plan.id}`, { isActive: !plan.isActive });
      await queryClient.invalidateQueries({ queryKey: queryKeys.providerPlans });
      setFeedback({ type: "success", text: `Plan "${plan.title}" ${plan.isActive ? "paused" : "activated"}.` });
    } catch (err) {
      setFeedback({ type: "error", text: err?.message || "Failed to update plan status." });
    }
  };

  const handleDeletePlan = async (plan) => {
    if (!window.confirm(`Delete "${plan.title}"? This action cannot be undone.`)) return;
    setFeedback({ type: "", text: "" });
    try {
      await apiClient.delete(`/provider/plans/${plan.id}`);
      await queryClient.invalidateQueries({ queryKey: queryKeys.providerPlans });
      setFeedback({ type: "success", text: `Plan "${plan.title}" deleted.` });
    } catch (err) {
      setFeedback({ type: "error", text: err?.message || "Failed to delete plan." });
    }
  };

  const handleSaveCapacity = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", text: "" });
    setIsUpdatingCapacity(true);
    try {
      await apiClient.patch("/provider/capacity", {
        lunchCapacity: Number(lunchCapacity),
        dinnerCapacity: Number(dinnerCapacity),
        lunchCutoffIst,
        dinnerCutoffIst,
        isAcceptingOrders,
      });
      await queryClient.invalidateQueries({ queryKey: queryKeys.providerMe });
      setFeedback({ type: "success", text: "Kitchen capacity & cutoff timings updated." });
    } catch (err) {
      setFeedback({ type: "error", text: err?.message || "Unable to update capacity settings." });
    } finally {
      setIsUpdatingCapacity(false);
    }
  };

  const handleAddHoliday = async (e) => {
    e.preventDefault();
    if (!holidayDate) return;
    setFeedback({ type: "", text: "" });
    try {
      await apiClient.post("/provider/holidays", {
        holidayDate,
        mealSlot: holidaySlot,
        reason: holidayReason.trim() || undefined,
      });
      setHolidayDate("");
      setHolidayReason("");
      await queryClient.invalidateQueries({ queryKey: queryKeys.providerMe });
      setFeedback({ type: "success", text: "Holiday scheduled. Active subscribers will be auto-credited on this date." });
    } catch (err) {
      setFeedback({ type: "error", text: err?.message || "Could not schedule holiday." });
    }
  };

  const handleRemoveHoliday = async (id) => {
    setFeedback({ type: "", text: "" });
    try {
      await apiClient.delete(`/provider/holidays/${id}`);
      await queryClient.invalidateQueries({ queryKey: queryKeys.providerMe });
    } catch (err) {
      setFeedback({ type: "error", text: err?.message || "Could not remove holiday." });
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-texture-stardust mix-blend-overlay"></div>
      </div>

      <Sidebar navItems={PROVIDER_NAV_ITEMS} activeTab="menu" onTabChange={(id) => handleProviderTabChange(navigate, id)} />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-12">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-12 lg:pt-0">
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Menu &amp; <span className="italic font-serif text-primary">Capacity</span>
              </h1>
              <p className="text-on-surface-variant mt-2 font-medium font-body text-lg">
                Manage your tiffin subscription plans, weekly menus, daily slot caps, and kitchen holidays.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(constants.route.createPlan)}
              className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined">add</span>
              Create New Plan
            </button>
          </header>

          {feedback.text && (
            <div
              className={`p-4 rounded-2xl text-sm font-semibold ${
                feedback.type === "error"
                  ? "bg-error/10 border border-error/20 text-error"
                  : "bg-emerald-100 border border-emerald-200 text-emerald-800"
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* Plans Grid */}
          <section>
            {isPlansLoading ? (
              <div className="p-10 rounded-3xl bg-white/70 text-center text-on-surface-variant font-medium">
                Loading your meal plans...
              </div>
            ) : plansError ? (
              <div className="p-8 rounded-3xl bg-error/10 border border-error/20 text-error font-semibold flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span>{plansError.message || "Complete your kitchen business details to start adding plans."}</span>
                <button
                  type="button"
                  onClick={() => navigate(constants.route.businessDetails)}
                  className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold uppercase tracking-wider shrink-0"
                >
                  Complete Onboarding
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] overflow-hidden shadow-[0_20px_40px_rgba(142,78,20,0.04)] border border-white group hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-52 relative overflow-hidden">
                        <img
                          src={plan.imageUrls?.[0] || FALLBACK_PLAN_IMG}
                          alt={plan.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/90 text-on-surface shadow">
                          {plan.isActive ? "Active" : "Paused"}
                        </div>
                        <div className="absolute top-4 right-4 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-2xl font-black text-primary shadow-lg border border-white text-sm">
                          ₹{Math.round(plan.dailyPricePaise / 100)}/meal
                        </div>
                      </div>
                      <div className="p-7">
                        <h3 className="text-xl font-black font-headline mb-2">{plan.title}</h3>
                        <p className="text-sm text-on-surface-variant font-medium line-clamp-2 mb-5 font-body leading-relaxed">
                          {plan.description || "Freshly cooked homestyle tiffin plan."}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-6">
                          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary">
                            {plan.mealSlot}
                          </span>
                          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-surface-container-high text-on-surface-variant">
                            {plan.cuisineType}
                          </span>
                          {plan.trialPricePaise && (
                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-800">
                              {plan.trialDays}d Trial ₹{Math.round(plan.trialPricePaise / 100)}
                            </span>
                          )}
                          {(plan.specialTags || []).slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-secondary/10 text-secondary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-7 pb-7 pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          title="Edit plan"
                          onClick={() => navigate(`${constants.route.createPlan}?planId=${plan.id}`)}
                          className="w-10 h-10 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-all"
                        >
                          <span className="material-symbols-outlined text-base">edit</span>
                        </button>
                        <button
                          type="button"
                          title="Delete plan"
                          onClick={() => handleDeletePlan(plan)}
                          className="w-10 h-10 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-error/10 hover:text-error transition-all"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleTogglePlanActive(plan)}
                        className="text-[11px] font-black uppercase tracking-widest text-primary hover:underline px-3 py-2 hover:bg-primary/5 rounded-xl transition-colors"
                      >
                        {plan.isActive ? "Pause Plan" : "Resume Plan"}
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => navigate(constants.route.createPlan)}
                  className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] border-2 border-dashed border-outline-variant/40 flex flex-col items-center justify-center p-12 hover:bg-white/80 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all gap-4 group min-h-[360px]"
                >
                  <div className="w-20 h-20 rounded-[1.5rem] bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform border border-primary/10">
                    <span className="material-symbols-outlined text-primary text-4xl">add</span>
                  </div>
                  <div className="text-center">
                    <p className="font-black text-xl font-headline text-on-surface mb-2">Add another plan</p>
                    <p className="text-sm text-on-surface-variant font-body">Configure rotating menus &amp; 3-day trials</p>
                  </div>
                </button>
              </div>
            )}
          </section>

          {/* Capacity & Holiday Controls */}
          {provider && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleSaveCapacity}
                className="lg:col-span-6 bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 sm:p-8 border border-white shadow-sm space-y-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">tune</span>
                    Daily Capacity &amp; Cutoffs
                  </h2>
                  <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-surface-container-high">
                    {provider.verificationStatus}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                      Lunch Cap / Day
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={500}
                      value={lunchCapacity}
                      onChange={(e) => setLunchCapacity(e.target.value)}
                      className="w-full rounded-xl border border-outline-variant/30 p-3 text-sm bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                      Lunch Cutoff (IST)
                    </label>
                    <input
                      type="time"
                      value={lunchCutoffIst}
                      onChange={(e) => setLunchCutoffIst(e.target.value)}
                      className="w-full rounded-xl border border-outline-variant/30 p-3 text-sm bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                      Dinner Cap / Day
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={500}
                      value={dinnerCapacity}
                      onChange={(e) => setDinnerCapacity(e.target.value)}
                      className="w-full rounded-xl border border-outline-variant/30 p-3 text-sm bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                      Dinner Cutoff (IST)
                    </label>
                    <input
                      type="time"
                      value={dinnerCutoffIst}
                      onChange={(e) => setDinnerCutoffIst(e.target.value)}
                      className="w-full rounded-xl border border-outline-variant/30 p-3 text-sm bg-white"
                    />
                  </div>
                </div>

                <label className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low cursor-pointer">
                  <div>
                    <p className="font-bold text-sm">Accepting New Orders</p>
                    <p className="text-xs text-on-surface-variant">
                      {provider.verificationStatus === "verified"
                        ? "Toggle off anytime if your kitchen is full."
                        : "Requires Admin FSSAI verification before enabling."}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={isAcceptingOrders}
                    disabled={provider.verificationStatus !== "verified"}
                    onChange={(e) => setIsAcceptingOrders(e.target.checked)}
                    className="h-5 w-5 rounded text-primary focus:ring-primary"
                  />
                </label>

                <button
                  type="submit"
                  disabled={isUpdatingCapacity}
                  className="w-full py-3.5 rounded-2xl bg-primary text-white font-bold text-sm hover:opacity-95 disabled:opacity-60"
                >
                  {isUpdatingCapacity ? "Saving..." : "Save Capacity Settings"}
                </button>
              </form>

              <div className="lg:col-span-6 bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 sm:p-8 border border-white shadow-sm space-y-5">
                <h2 className="text-xl font-extrabold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">event_busy</span>
                  Kitchen Holidays / Off-Days
                </h2>

                <form onSubmit={handleAddHoliday} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="date"
                    required
                    value={holidayDate}
                    onChange={(e) => setHolidayDate(e.target.value)}
                    className="rounded-xl border border-outline-variant/30 p-3 text-sm bg-white"
                  />
                  <select
                    value={holidaySlot}
                    onChange={(e) => setHolidaySlot(e.target.value)}
                    className="rounded-xl border border-outline-variant/30 p-3 text-sm bg-white"
                  >
                    <option value="both">Full Day (Both)</option>
                    <option value="lunch">Lunch Only</option>
                    <option value="dinner">Dinner Only</option>
                  </select>
                  <button
                    type="submit"
                    className="rounded-xl bg-primary text-white font-bold text-sm px-4 py-3 hover:opacity-95"
                  >
                    Add Off-Day
                  </button>
                  <input
                    type="text"
                    value={holidayReason}
                    onChange={(e) => setHolidayReason(e.target.value)}
                    placeholder="Reason (optional, e.g. Festival / Family event)"
                    className="sm:col-span-3 rounded-xl border border-outline-variant/30 p-3 text-sm bg-white"
                  />
                </form>

                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {holidays.length === 0 ? (
                    <p className="text-sm text-on-surface-variant">No upcoming holidays scheduled.</p>
                  ) : (
                    holidays.map((h) => (
                      <div
                        key={h.id}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-surface-container-low text-sm"
                      >
                        <div>
                          <p className="font-bold">
                            {h.holidayDate} • <span className="uppercase text-xs text-primary">{h.mealSlot}</span>
                          </p>
                          {h.reason && <p className="text-xs text-on-surface-variant">{h.reason}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveHoliday(h.id)}
                          className="text-xs font-bold text-error hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default memo(MenuManagement);
