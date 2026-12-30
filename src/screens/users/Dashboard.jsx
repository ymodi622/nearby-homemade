import { memo, useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import { useAuth } from "../../Context";
import constants from "../../helpers/constants";
import envs from "../../helpers/envs";
import MEDIA from "../../helpers/media";
import {
  apiClient,
  queryClient,
  queryKeys,
  useApiMutation,
  useApiQuery,
  useOrderEventStream,
} from "../../helpers/queries";

const TABS = [
  { id: "meals", label: "My Meals", icon: "restaurant" },
  { id: "taste", label: "My Taste", icon: "favorite" },
  { id: "profile", label: "My Profile", icon: "person" },
];

const DIETARY_OPTIONS = [
  { id: "pure_veg", label: "Pure Veg" },
  { id: "jain", label: "Jain (No Onion/Garlic)" },
  { id: "satvik", label: "Satvik / Low Spice" },
  { id: "high_protein", label: "High Protein" },
  { id: "diabetic", label: "Diabetic Friendly" },
  { id: "eggetarian", label: "Eggetarian" },
];

const SPICE_LEVELS = [
  { value: 1, label: "Mild" },
  { value: 2, label: "Medium" },
  { value: 3, label: "Hot" },
  { value: 4, label: "Extra Hot" },
];

const OIL_LEVELS = [
  { value: 1, label: "Low Oil" },
  { value: 2, label: "Moderate" },
  { value: 3, label: "Rich / Ghee" },
];

const ORDER_STEPS = [
  { key: "scheduled", label: "Scheduled" },
  { key: "preparing", label: "Preparing" },
  { key: "ready", label: "Packed" },
  { key: "out_for_delivery", label: "Out for Delivery" },
  { key: "delivered", label: "Delivered" },
];

function formatInr(paise) {
  return `₹${Math.round((Number(paise) || 0) / 100).toLocaleString("en-IN")}`;
}

function formatStatusLabel(status) {
  return String(status || "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const SubscriptionCalendarPanel = ({ subscriptionId, onQuickSkip }) => {
  const { data, isLoading } = useApiQuery(
    queryKeys.subscriptionCalendar(subscriptionId),
    `/subscriptions/${subscriptionId}/calendar`,
    { enabled: Boolean(subscriptionId) }
  );

  if (isLoading) {
    return <p className="text-xs text-on-surface-variant py-4">Loading meal calendar...</p>;
  }

  const days = data?.days ?? [];
  if (days.length === 0) {
    return <p className="text-xs text-on-surface-variant py-4">No calendar days available.</p>;
  }

  return (
    <div className="mt-5 pt-5 border-t border-outline-variant/15">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[11px] font-black uppercase tracking-widest text-on-surface-variant">
          Meal Calendar ({days.length} days)
        </p>
        <p className="text-[11px] text-on-surface-variant">
          Cutoffs: Lunch {data?.lunchCutoffIst?.slice(0, 5)} · Dinner {data?.dinnerCutoffIst?.slice(0, 5)} IST
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
        {days.slice(0, 21).map((day) => (
          <div
            key={day.date}
            className="bg-surface-container-lowest rounded-2xl p-3 border border-outline-variant/15 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-on-surface-variant">{day.weekday}</span>
              <span className="text-xs font-bold text-on-surface">{day.date.slice(5)}</span>
            </div>
            {day.slots.map((slot) => (
              <div key={slot.mealSlot} className="flex flex-col gap-1">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-center capitalize ${
                    slot.status === "delivered"
                      ? "bg-emerald-100 text-emerald-800"
                      : slot.status === "skipped" || slot.status === "holiday"
                        ? "bg-amber-100 text-amber-800"
                        : slot.status === "preparing" || slot.status === "ready" || slot.status === "out_for_delivery"
                          ? "bg-primary/15 text-primary"
                          : "bg-surface-container text-on-surface-variant"
                  }`}
                >
                  {slot.mealSlot}: {formatStatusLabel(slot.status)}
                </span>
                {slot.canSkip && (
                  <button
                    type="button"
                    onClick={() => onQuickSkip(day.date, slot.mealSlot)}
                    className="text-[10px] font-black text-primary hover:underline"
                  >
                    Skip
                  </button>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("meals");
  const [feedback, setFeedback] = useState(null);
  const [expandedCalendarId, setExpandedCalendarId] = useState(null);

  // Skip modal state
  const [skipModal, setSkipModal] = useState(null); // { subscription, skipDate, mealSlot }
  const [skipCreditAction, setSkipCreditAction] = useState("extend_end_date");
  const [skipReason, setSkipReason] = useState("");

  // Pause modal state
  const [pauseModalSub, setPauseModalSub] = useState(null);
  const [pauseMode, setPauseMode] = useState("travel"); // 'travel' | 'indefinite'
  const [pauseStartDate, setPauseStartDate] = useState("");
  const [pauseEndDate, setPauseEndDate] = useState("");
  const [pauseReason, setPauseReason] = useState("");

  // 1-tap meal issue report modal state
  const [issueModalOrder, setIssueModalOrder] = useState(null);
  const [issueType, setIssueType] = useState("late");
  const [issueDescription, setIssueDescription] = useState("");

  // Taste preferences local state
  const [dietTypes, setDietTypes] = useState([]);
  const [spiceLevel, setSpiceLevel] = useState(2);
  const [oilLevel, setOilLevel] = useState(1);

  const {
    data: subsData,
    isLoading: subsLoading,
    refetch: refetchSubs,
  } = useApiQuery(queryKeys.subscriptions, "/subscriptions/me", { enabled: isAuthenticated });

  const { data: prefsData } = useApiQuery(queryKeys.userPreferences, "/users/me/preferences", {
    enabled: isAuthenticated,
  });

  const { data: addressesData } = useApiQuery(queryKeys.userAddresses, "/users/me/addresses", {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    const prefs = prefsData?.preferences ?? prefsData;
    if (prefs) {
      setDietTypes(Array.isArray(prefs.dietTypes) ? prefs.dietTypes : []);
      setSpiceLevel(Number(prefs.spiceLevel) || 2);
      setOilLevel(Number(prefs.oilLevel) || 1);
    }
  }, [prefsData]);

  // Real-time SSE updates for customer meal statuses
  const { connected: sseConnected } = useOrderEventStream("/orders/stream", {
    enabled: isAuthenticated,
    onEvent: (evt) => {
      if (evt?.type === "order.status_updated") {
        setFeedback({
          type: "success",
          text: `Order ${evt.orderCode} is now ${formatStatusLabel(evt.status)}`,
        });
        queryClient.invalidateQueries({ queryKey: queryKeys.subscriptions });
        if (expandedCalendarId) {
          queryClient.invalidateQueries({ queryKey: queryKeys.subscriptionCalendar(expandedCalendarId) });
        }
      }
    },
  });

  const skipMutation = useApiMutation((vars) => `/subscriptions/${vars.subscriptionId}/skips`, {
    method: "POST",
    onSuccess: (res) => {
      const msg = res?.alreadySkipped
        ? "This meal slot was already skipped."
        : res?.walletCreditedPaise > 0
          ? `Meal skipped! ${formatInr(res.walletCreditedPaise)} credited to your wallet.`
          : `Meal skipped! Subscription extended to ${res?.currentEndDate}.`;
      setFeedback({ type: "success", text: msg });
      setSkipModal(null);
      setSkipReason("");
      queryClient.invalidateQueries({ queryKey: queryKeys.subscriptions });
      if (expandedCalendarId) {
        queryClient.invalidateQueries({ queryKey: queryKeys.subscriptionCalendar(expandedCalendarId) });
      }
    },
    onError: (err) => setFeedback({ type: "error", text: err.message || "Could not skip meal" }),
  });

  const undoSkipMutation = useApiMutation(
    (vars) => `/subscriptions/${vars.subscriptionId}/skips/${vars.skipId}`,
    {
      method: "DELETE",
      onSuccess: () => {
        setFeedback({ type: "success", text: "Skip cancelled. Your meal is back on the schedule." });
        queryClient.invalidateQueries({ queryKey: queryKeys.subscriptions });
      },
      onError: (err) => setFeedback({ type: "error", text: err.message || "Could not undo skip" }),
    }
  );

  const pauseMutation = useApiMutation((vars) => `/subscriptions/${vars.subscriptionId}/pause`, {
    method: "POST",
    onSuccess: (res) => {
      const msg =
        res?.mode === "travel_range"
          ? `Travel pause applied (${res.skippedSlotsCount} meal(s) skipped). New end date: ${res.currentEndDate}.`
          : "Subscription paused. You can resume anytime.";
      setFeedback({ type: "success", text: msg });
      setPauseModalSub(null);
      setPauseStartDate("");
      setPauseEndDate("");
      setPauseReason("");
      queryClient.invalidateQueries({ queryKey: queryKeys.subscriptions });
    },
    onError: (err) => setFeedback({ type: "error", text: err.message || "Could not pause subscription" }),
  });

  const resumeMutation = useApiMutation((vars) => `/subscriptions/${vars.subscriptionId}/resume`, {
    method: "POST",
    onSuccess: (res) => {
      setFeedback({ type: "success", text: `Subscription resumed! Current end date: ${res?.currentEndDate}.` });
      queryClient.invalidateQueries({ queryKey: queryKeys.subscriptions });
    },
    onError: (err) => setFeedback({ type: "error", text: err.message || "Could not resume subscription" }),
  });

  const savePrefsMutation = useApiMutation("/users/me/preferences", {
    method: "PUT",
    onSuccess: () => {
      setFeedback({ type: "success", text: "Taste preferences updated! Your discovery match scores will refresh." });
      queryClient.invalidateQueries({ queryKey: queryKeys.userPreferences });
    },
    onError: (err) => setFeedback({ type: "error", text: err.message || "Failed to save preferences" }),
  });

  const todayOrders = subsData?.todayOrders ?? [];
  const subscriptions = subsData?.subscriptions ?? [];
  const walletBalancePaise = subsData?.walletBalancePaise ?? 0;
  const todayIst = subsData?.todayIst ?? new Date().toISOString().slice(0, 10);
  const addresses = addressesData?.addresses ?? [];

  const toggleDiet = (id) => {
    setDietTypes((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const openSkipModal = (sub, defaultDate, defaultSlot) => {
    const fallbackSlot = sub.mealSlot === "dinner" ? "dinner" : "lunch";
    setSkipCreditAction("extend_end_date");
    setSkipReason("");
    setSkipModal({
      subscription: sub,
      skipDate: defaultDate || todayIst,
      mealSlot: defaultSlot || fallbackSlot,
    });
  };

  const handleConfirmSkip = (e) => {
    e.preventDefault();
    if (!skipModal) return;
    skipMutation.mutate({
      subscriptionId: skipModal.subscription.id,
      idempotencyKey: `skip-${skipModal.subscription.id}-${skipModal.skipDate}-${skipModal.mealSlot}`,
      body: {
        skipDate: skipModal.skipDate,
        mealSlot: skipModal.mealSlot,
        creditAction: skipCreditAction,
        reason: skipReason.trim() || undefined,
      },
    });
  };

  const handleConfirmPause = (e) => {
    e.preventDefault();
    if (!pauseModalSub) return;
    pauseMutation.mutate({
      subscriptionId: pauseModalSub.id,
      body:
        pauseMode === "travel"
          ? {
              startDate: pauseStartDate,
              endDate: pauseEndDate,
              reason: pauseReason.trim() || undefined,
            }
          : { reason: pauseReason.trim() || undefined },
    });
  };

  const handleDownloadInvoice = async (subscriptionId) => {
    try {
      const baseUrl = envs.API_URL.replace(/\/+$/, "");
      window.open(`${baseUrl}/checkout/invoices/${subscriptionId}?stream=true`, "_blank", "noopener");
    } catch {
      await apiClient.get(`/checkout/invoices/${subscriptionId}`);
    }
  };

  const firstName = (user?.fullName || "Foodie").split(" ")[0];

  return (
    <div className="bg-surface text-on-surface min-h-screen font-manrope selection:bg-primary/20 selection:text-primary relative flex flex-col">
      {/* Immersive Organic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-texture-stardust mix-blend-overlay"></div>
      </div>

      <Header navItems={[]} />

      <main className="max-w-[1200px] w-full mx-auto px-6 md:px-10 pt-10 pb-24 relative z-10 flex-grow animate-[fade-in_0.5s_ease-out_forwards]">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                  sseConnected ? "bg-emerald-100 text-emerald-700" : "bg-surface-container-high text-on-surface-variant"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${sseConnected ? "bg-emerald-500 animate-pulse" : "bg-outline"}`} />
                {sseConnected ? "Live Meal Tracking" : "Sync Ready"}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface mb-2">
              Welcome to your <span className="text-primary italic font-serif">Kitchen</span>
            </h1>
            <p className="text-on-surface-variant font-body text-lg">
              Hi {firstName}, manage your daily tiffins, skips, and taste profile here.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white/80 backdrop-blur-md border border-white rounded-2xl px-5 py-3 shadow-sm">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Wallet Credits</p>
              <p className="text-xl font-black font-headline text-primary">{formatInr(walletBalancePaise)}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate(constants.route.discovery)}
              className="px-5 py-3.5 rounded-2xl bg-primary text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity"
            >
              Explore Kitchens
            </button>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`mb-6 px-5 py-3.5 rounded-2xl flex items-center justify-between gap-4 text-sm font-bold border ${
              feedback.type === "error"
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : "bg-emerald-50 text-emerald-800 border-emerald-200"
            }`}
          >
            <span>{feedback.text}</span>
            <button type="button" onClick={() => setFeedback(null)} className="text-xs uppercase tracking-wider opacity-70 hover:opacity-100">
              Dismiss
            </button>
          </div>
        )}

        {/* Tabbed Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold uppercase tracking-widest text-xs transition-all flex-shrink-0 ${
                activeTab === tab.id
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white/60 backdrop-blur-md text-on-surface-variant hover:bg-white hover:text-on-surface border border-outline-variant/10"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="bg-white/70 backdrop-blur-2xl rounded-[3rem] p-6 md:p-12 shadow-[0_20px_60px_rgba(142,78,20,0.05)] border border-white min-h-[500px]">
          {/* MY MEALS */}
          {activeTab === "meals" && (
            <div className="animate-[slide-up_0.4s_ease-out_forwards] space-y-10">
              {/* Today's Live Meal Cards */}
              <section>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-black font-headline">Today&apos;s Meals ({todayIst})</h2>
                  <button
                    type="button"
                    onClick={() => refetchSubs()}
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">refresh</span> Refresh
                  </button>
                </div>

                {subsLoading ? (
                  <p className="text-sm text-on-surface-variant">Loading your meals...</p>
                ) : todayOrders.length === 0 ? (
                  <div className="bg-surface-container-lowest rounded-[2rem] p-8 border border-outline-variant/15 text-center">
                    <span className="material-symbols-outlined text-4xl text-outline mb-2">lunch_dining</span>
                    <p className="font-bold text-on-surface">No meals generated for today yet</p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Orders appear here automatically right after your kitchen&apos;s Lunch (9:00 AM) or Dinner (4:00 PM) IST cutoff.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {todayOrders.map((order) => {
                      const currentIdx = Math.max(
                        0,
                        ORDER_STEPS.findIndex((s) => s.key === order.status)
                      );
                      return (
                        <div
                          key={order.id}
                          className="bg-white p-6 rounded-[2rem] border border-outline-variant/15 shadow-sm space-y-5"
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
                                <img
                                  src={order.planImage || MEDIA.THALI_NORTH}
                                  alt={order.kitchenName}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 text-primary">
                                    {formatStatusLabel(order.status)}
                                  </span>
                                  <span className="text-xs font-bold uppercase text-on-surface-variant">
                                    {order.mealSlot} · Qty {order.quantity}
                                  </span>
                                  <span className="text-xs text-on-surface-variant">{order.orderCode}</span>
                                </div>
                                <h3 className="text-lg font-bold font-headline">{order.kitchenName}</h3>
                                <p className="text-xs text-on-surface-variant">{order.planTitle}</p>
                              </div>
                            </div>

                            {/* Customer-only Delivery OTP */}
                            {order.status !== "delivered" && order.status !== "cancelled" && order.deliveryOtp && (
                              <div className="bg-secondary/10 border border-secondary/20 rounded-2xl px-4 py-3 text-center">
                                <p className="text-[10px] font-black uppercase tracking-widest text-secondary">
                                  Delivery OTP
                                </p>
                                <p className="text-2xl font-black tracking-[0.25em] text-on-surface font-mono">
                                  {order.deliveryOtp}
                                </p>
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2">
                              {order.status === "delivered" && order.deliveryProofUrl && (
                                <a
                                  href={order.deliveryProofUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-xs font-bold text-primary underline mr-2"
                                >
                                  View Delivery Proof
                                </a>
                              )}
                              {order.status === "delivered" && (
                                <button
                                  type="button"
                                  onClick={() => navigate(`${constants.route.review}?orderId=${order.id}`)}
                                  className="px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:opacity-90 transition-opacity"
                                >
                                  Rate Meal
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  setIssueModalOrder(order);
                                  setIssueType("late");
                                  setIssueDescription("");
                                }}
                                className="px-3.5 py-2 rounded-xl border border-outline-variant/30 text-on-surface-variant text-xs font-bold hover:border-error hover:text-error transition-colors"
                              >
                                Report Issue
                              </button>
                            </div>
                          </div>

                          {/* Status Stepper */}
                          {order.status !== "cancelled" && order.status !== "failed" && (
                            <div className="grid grid-cols-5 gap-2 pt-2">
                              {ORDER_STEPS.map((step, idx) => {
                                const done = idx <= currentIdx;
                                return (
                                  <div key={step.key} className="flex flex-col items-center gap-1.5">
                                    <div
                                      className={`w-full h-2 rounded-full transition-colors ${
                                        done ? "bg-primary" : "bg-surface-container-high"
                                      }`}
                                    />
                                    <span
                                      className={`text-[10px] font-bold text-center ${
                                        done ? "text-primary" : "text-on-surface-variant/60"
                                      }`}
                                    >
                                      {step.label}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Active & Historical Subscriptions */}
              <section>
                <h2 className="text-2xl font-black font-headline mb-5">My Subscriptions</h2>
                {subscriptions.length === 0 ? (
                  <div className="bg-white p-10 rounded-[2rem] border border-outline-variant/15 text-center">
                    <h3 className="text-lg font-bold font-headline mb-2">No active tiffin subscriptions yet</h3>
                    <p className="text-sm text-on-surface-variant mb-5">
                      Start with a 3-day paid trial from a verified homemaker near you.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate(constants.route.discovery)}
                      className="px-6 py-3 rounded-2xl bg-primary text-white font-bold text-xs uppercase tracking-widest"
                    >
                      Find Nearby Kitchens
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {subscriptions.map((sub) => {
                      const pct =
                        sub.totalMealsBooked > 0
                          ? Math.min(100, Math.round((sub.mealsConsumed / sub.totalMealsBooked) * 100))
                          : 0;
                      const isExpanded = expandedCalendarId === sub.id;

                      return (
                        <div
                          key={sub.id}
                          className="bg-white p-6 rounded-[2rem] border border-outline-variant/15 shadow-sm"
                        >
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div className="flex items-start gap-4">
                              <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-surface-container">
                                <img
                                  src={sub.plan?.imageUrls?.[0] || MEDIA.THALI_PROTEIN}
                                  alt={sub.kitchen?.kitchenName || "Kitchen"}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                  <span
                                    className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                                      sub.status === "active"
                                        ? "bg-emerald-100 text-emerald-700"
                                        : sub.status === "paused"
                                          ? "bg-amber-100 text-amber-800"
                                          : "bg-surface-container-high text-on-surface-variant"
                                    }`}
                                  >
                                    {formatStatusLabel(sub.status)}
                                  </span>
                                  {sub.isTrial && (
                                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-secondary/15 text-secondary">
                                      3-Day Trial
                                    </span>
                                  )}
                                  <span className="text-xs font-bold text-on-surface-variant capitalize">
                                    {sub.mealSlot} · {sub.startDate} to {sub.currentEndDate}
                                  </span>
                                </div>
                                <h3 className="text-xl font-bold font-headline">
                                  {sub.kitchen?.kitchenName || "Home Kitchen"}
                                </h3>
                                <p className="text-sm text-on-surface-variant">
                                  {sub.plan?.title || "Daily Tiffin Plan"} · {formatInr(sub.unitPricePaise)}/meal
                                </p>

                                {/* Meal Progress */}
                                <div className="mt-3 max-w-sm">
                                  <div className="flex justify-between text-[11px] font-bold text-on-surface-variant mb-1">
                                    <span>
                                      {sub.mealsConsumed} of {sub.totalMealsBooked} meals delivered
                                    </span>
                                    <span className="text-primary">{sub.mealsRemaining} left</span>
                                  </div>
                                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                                    <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-2">
                              {sub.status === "active" && sub.plan?.allowSkip && (
                                <button
                                  type="button"
                                  onClick={() => openSkipModal(sub)}
                                  className="px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-black uppercase tracking-wider hover:opacity-90"
                                >
                                  1-Click Skip
                                </button>
                              )}

                              {sub.status === "active" && sub.plan?.allowPause && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPauseMode("travel");
                                    setPauseStartDate(todayIst);
                                    setPauseEndDate(todayIst);
                                    setPauseModalSub(sub);
                                  }}
                                  className="px-4 py-2.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-black uppercase tracking-wider hover:bg-amber-100"
                                >
                                  Pause / Travel
                                </button>
                              )}

                              {sub.status === "paused" && (
                                <button
                                  type="button"
                                  disabled={resumeMutation.isPending}
                                  onClick={() => resumeMutation.mutate({ subscriptionId: sub.id, body: {} })}
                                  className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black uppercase tracking-wider hover:opacity-90"
                                >
                                  Resume Plan
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => setExpandedCalendarId(isExpanded ? null : sub.id)}
                                className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20 text-on-surface text-xs font-bold hover:bg-surface-container"
                              >
                                {isExpanded ? "Hide Calendar" : "Meal Calendar"}
                              </button>

                              {sub.invoiceAvailable && (
                                <button
                                  type="button"
                                  onClick={() => handleDownloadInvoice(sub.id)}
                                  className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20 text-on-surface text-xs font-bold hover:bg-surface-container"
                                >
                                  GST Invoice
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Upcoming Skips Chips */}
                          {sub.upcomingSkips?.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-outline-variant/10 flex flex-wrap items-center gap-2">
                              <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                                Scheduled Skips:
                              </span>
                              {sub.upcomingSkips.map((sk) => (
                                <span
                                  key={sk.id}
                                  className="inline-flex items-center gap-2 text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full"
                                >
                                  {sk.skipDate} ({sk.mealSlot}) ·{" "}
                                  {sk.creditAction === "wallet_credit" ? "Wallet" : "+1 Day"}
                                  {sk.canUndo && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        undoSkipMutation.mutate({ subscriptionId: sub.id, skipId: sk.id })
                                      }
                                      className="text-rose-700 hover:underline font-black ml-1"
                                    >
                                      Undo
                                    </button>
                                  )}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Expandable Meal Calendar */}
                          {isExpanded && (
                            <SubscriptionCalendarPanel
                              subscriptionId={sub.id}
                              onQuickSkip={(date, slot) => openSkipModal(sub, date, slot)}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* MY TASTE */}
          {activeTab === "taste" && (
            <div className="animate-[slide-up_0.4s_ease-out_forwards] max-w-3xl">
              <h2 className="text-2xl font-black font-headline mb-4">Dietary Profile</h2>
              <p className="text-on-surface-variant font-body mb-8 leading-relaxed">
                We use these preferences to calculate your Kitchen Match Score and send dietary notes to your homemaker.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                {DIETARY_OPTIONS.map((pref) => {
                  const active = dietTypes.includes(pref.id);
                  return (
                    <button
                      key={pref.id}
                      type="button"
                      onClick={() => toggleDiet(pref.id)}
                      className={`flex flex-col items-center justify-center p-6 rounded-[2rem] border-2 transition-all group ${
                        active
                          ? "border-primary bg-primary/5 text-primary shadow-sm"
                          : "border-outline-variant/10 bg-white text-on-surface-variant hover:border-primary/30"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 transition-colors ${
                          active
                            ? "bg-primary text-white"
                            : "bg-surface-container text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px] font-black">
                          {active ? "check" : "add"}
                        </span>
                      </div>
                      <span className="font-bold text-sm text-center font-headline leading-tight">{pref.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container-lowest p-6 rounded-[2rem] border border-outline-variant/10">
                  <h3 className="font-bold font-headline mb-4">Spice Level</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {SPICE_LEVELS.map((level) => (
                      <button
                        key={level.value}
                        type="button"
                        onClick={() => setSpiceLevel(level.value)}
                        className={`py-3 rounded-xl font-bold text-xs transition-colors ${
                          spiceLevel === level.value
                            ? "bg-secondary text-white shadow-md"
                            : "bg-white border border-outline-variant/20 hover:bg-surface-container text-on-surface-variant"
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-6 rounded-[2rem] border border-outline-variant/10">
                  <h3 className="font-bold font-headline mb-4">Oil Preference</h3>
                  <div className="flex flex-col gap-2">
                    {OIL_LEVELS.map((level) => (
                      <button
                        key={level.value}
                        type="button"
                        onClick={() => setOilLevel(level.value)}
                        className={`py-2.5 px-4 rounded-xl font-bold text-xs text-left transition-colors ${
                          oilLevel === level.value
                            ? "bg-primary text-white shadow-sm"
                            : "bg-white border border-outline-variant/20 hover:bg-surface-container text-on-surface-variant"
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={savePrefsMutation.isPending}
                onClick={() =>
                  savePrefsMutation.mutate({
                    body: { dietTypes, spiceLevel, oilLevel },
                  })
                }
                className="mt-8 bg-primary text-white px-8 py-4 rounded-[1.5rem] font-black tracking-widest uppercase text-xs shadow-lg shadow-primary/20 hover:opacity-90 disabled:opacity-50"
              >
                {savePrefsMutation.isPending ? "Saving..." : "Save Taste Profile"}
              </button>
            </div>
          )}

          {/* MY PROFILE */}
          {activeTab === "profile" && (
            <div className="animate-[slide-up_0.4s_ease-out_forwards] max-w-2xl">
              <h2 className="text-2xl font-black font-headline mb-8">Personal Details</h2>

              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-outline-variant/10">
                <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img src={MEDIA.AVATAR_USER} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-headline mb-1">{user?.fullName || "TiffinAI Member"}</h3>
                  <p className="text-on-surface-variant text-sm font-body mb-2">
                    {user?.phone || user?.email || "Verified Account"}
                  </p>
                  <span className="bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    {user?.role || "consumer"}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="bg-white p-5 rounded-2xl border border-outline-variant/10">
                  <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">
                    Registered Mobile
                  </p>
                  <p className="font-bold text-on-surface">{user?.phone || "Not set"}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-outline-variant/10">
                  <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">
                    Saved Delivery Addresses ({addresses.length})
                  </p>
                  {addresses.length === 0 ? (
                    <p className="text-sm text-on-surface-variant">
                      No addresses saved yet. Complete onboarding to add your PG/apartment address.
                    </p>
                  ) : (
                    <ul className="space-y-2 mt-2">
                      {addresses.map((addr) => (
                        <li key={addr.id} className="text-sm text-on-surface">
                          <span className="font-bold">{addr.label}:</span> {addr.buildingPgName ? `${addr.buildingPgName}, ` : ""}
                          {addr.addressLine}, {addr.pincode}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate(constants.route.userOnboarding)}
                className="bg-primary text-white px-7 py-3.5 rounded-2xl font-black tracking-widest uppercase text-xs shadow-lg shadow-primary/20 hover:opacity-90"
              >
                Update Preferences & Addresses
              </button>
            </div>
          )}
        </div>
      </main>

      {/* 1-Click Skip Modal */}
      {skipModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmSkip}
            className="bg-white rounded-[2rem] p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5"
          >
            <h3 className="text-xl font-black font-headline">Skip a Meal</h3>
            <p className="text-xs text-on-surface-variant">
              Must be submitted before kitchen IST cutoff (Lunch{" "}
              {skipModal.subscription.kitchen?.lunchCutoffIst?.slice(0, 5) || "09:00"}, Dinner{" "}
              {skipModal.subscription.kitchen?.dinnerCutoffIst?.slice(0, 5) || "16:00"}).
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                  Date
                </label>
                <input
                  type="date"
                  required
                  min={skipModal.subscription.startDate}
                  max={skipModal.subscription.currentEndDate}
                  value={skipModal.skipDate}
                  onChange={(e) => setSkipModal((prev) => ({ ...prev, skipDate: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/30 text-sm font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                  Meal Slot
                </label>
                <select
                  value={skipModal.mealSlot}
                  onChange={(e) => setSkipModal((prev) => ({ ...prev, mealSlot: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/30 text-sm font-bold capitalize"
                >
                  {(skipModal.subscription.mealSlot === "both"
                    ? ["lunch", "dinner"]
                    : [skipModal.subscription.mealSlot]
                  ).map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-2">
                Carry-Forward Credit Option
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSkipCreditAction("extend_end_date")}
                  className={`p-3 rounded-xl border text-left text-xs font-bold ${
                    skipCreditAction === "extend_end_date"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-outline-variant/20 text-on-surface-variant"
                  }`}
                >
                  Extend End Date (+1 Day)
                </button>
                <button
                  type="button"
                  onClick={() => setSkipCreditAction("wallet_credit")}
                  className={`p-3 rounded-xl border text-left text-xs font-bold ${
                    skipCreditAction === "wallet_credit"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-outline-variant/20 text-on-surface-variant"
                  }`}
                >
                  Wallet Credit ({formatInr(skipModal.subscription.unitPricePaise)})
                </button>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                Reason (Optional)
              </label>
              <input
                type="text"
                value={skipReason}
                onChange={(e) => setSkipReason(e.target.value)}
                placeholder="e.g., Office lunch outing"
                className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/30 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSkipModal(null)}
                className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={skipMutation.isPending}
                className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-black uppercase tracking-wider disabled:opacity-50"
              >
                {skipMutation.isPending ? "Skipping..." : "Confirm Skip"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pause / Travel Modal */}
      {pauseModalSub && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmPause}
            className="bg-white rounded-[2rem] p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5"
          >
            <h3 className="text-xl font-black font-headline">Pause Subscription</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPauseMode("travel")}
                className={`p-3 rounded-xl border text-xs font-bold ${
                  pauseMode === "travel" ? "border-primary bg-primary/10 text-primary" : "border-outline-variant/20"
                }`}
              >
                Travel Dates
              </button>
              <button
                type="button"
                onClick={() => setPauseMode("indefinite")}
                className={`p-3 rounded-xl border text-xs font-bold ${
                  pauseMode === "indefinite"
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-outline-variant/20"
                }`}
              >
                Pause Until Resumed
              </button>
            </div>

            {pauseMode === "travel" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                    From
                  </label>
                  <input
                    type="date"
                    required
                    value={pauseStartDate}
                    onChange={(e) => setPauseStartDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/30 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                    To
                  </label>
                  <input
                    type="date"
                    required
                    min={pauseStartDate}
                    value={pauseEndDate}
                    onChange={(e) => setPauseEndDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/30 text-sm font-bold"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                Reason (Optional)
              </label>
              <input
                type="text"
                value={pauseReason}
                onChange={(e) => setPauseReason(e.target.value)}
                placeholder="e.g., Travelling home"
                className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/30 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPauseModalSub(null)}
                className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={pauseMutation.isPending}
                className="px-5 py-2.5 rounded-xl bg-amber-600 text-white text-xs font-black uppercase tracking-wider disabled:opacity-50"
              >
                {pauseMutation.isPending ? "Pausing..." : "Confirm Pause"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 1-Tap Meal Issue Report Modal */}
      {issueModalOrder && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                const res = await apiClient.post("/support/tickets", {
                  dailyOrderId: issueModalOrder.id,
                  issueType,
                  description: issueDescription.trim(),
                });
                setFeedback({
                  type: "success",
                  text: `Support ticket ${res?.ticket?.ticketCode || ""} submitted. Our ops team will review and credit your wallet if applicable.`,
                });
                setIssueModalOrder(null);
                setIssueDescription("");
              } catch (err) {
                setFeedback({ type: "error", text: err?.message || "Could not submit issue report." });
              }
            }}
            className="bg-white rounded-[2rem] p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-5"
          >
            <div>
              <h3 className="text-xl font-black font-headline">Report Meal Issue</h3>
              <p className="text-xs text-on-surface-variant mt-1">
                Order #{issueModalOrder.orderCode} · {issueModalOrder.kitchenName}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block">
                Issue Category
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "late", label: "Late Delivery" },
                  { id: "missing_item", label: "Missing Item" },
                  { id: "spilled", label: "Spilled / Damaged" },
                  { id: "quality_issue", label: "Quality Issue" },
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setIssueType(opt.id)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                      issueType === opt.id
                        ? "bg-primary text-white border-primary"
                        : "border-outline-variant/30 text-on-surface-variant hover:border-primary/40"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                Describe what happened
              </label>
              <textarea
                rows={3}
                required
                minLength={5}
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                placeholder="Share quick details so our ops desk can resolve or issue instant wallet credit..."
                className="w-full px-3 py-2.5 rounded-xl border border-outline-variant/30 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIssueModalOrder(null)}
                className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-error text-white text-xs font-black uppercase tracking-wider hover:opacity-90"
              >
                Submit Report
              </button>
            </div>
          </form>
        </div>
      )}

      <Footer />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default memo(UserDashboard);
