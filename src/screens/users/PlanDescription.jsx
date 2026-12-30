import { memo, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import { useAuth } from "../../Context";
import constants from "../../helpers/constants";
import { injectAssets } from "../../helpers/injectAssets";
import MEDIA from "../../helpers/media";
import { queryKeys, useApiQuery } from "../../helpers/queries";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SPICE_LABELS = { 1: "Mild", 2: "Medium", 3: "Spicy", 4: "Extra Spicy" };
const OIL_LABELS = { 1: "Low Oil", 2: "Medium Oil", 3: "Rich" };

function formatInr(paise) {
  return `₹${Math.round((paise || 0) / 100).toLocaleString("en-IN")}`;
}

const AttributeChip = ({ label }) => (
  <span className="px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-primary text-xs font-bold">
    {label}
  </span>
);

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
    <div className="flex items-center gap-3 text-on-surface-variant">
      <span className="material-symbols-outlined text-primary text-lg">{icon}</span>
      <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{label}</span>
    </div>
    <span className="font-black text-on-surface text-sm">{value}</span>
  </div>
);

const PlanDescription = () => {
  const navigate = useNavigate();
  const { planId } = useParams();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    injectAssets();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [planId]);

  const { data, isLoading, isError, error } = useApiQuery(queryKeys.plan(planId), `/plans/${planId}`, {
    enabled: Boolean(planId),
  });

  const plan = data?.plan;
  const kitchen = data?.kitchen;

  const goToCheckout = (isTrial) => {
    if (!plan) return;
    navigate(`${constants.route.checkout}?planId=${plan.id}${isTrial ? "&trial=1" : ""}`, {
      state: { planId: plan.id, isTrial },
    });
  };

  const minDuration = plan?.allowedDurations?.length ? Math.min(...plan.allowedDurations) : 7;
  const planImg = plan?.imageUrls?.[0] || MEDIA.THALI_NORTH;

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Header
        rightAddon={
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              Back
            </button>
            {isAuthenticated && (
              <div
                onClick={() => navigate(constants.route.dashboard)}
                className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors"
              >
                <img className="w-full h-full object-cover" alt="User avatar" src={MEDIA.AVATAR_USER} />
              </div>
            )}
          </div>
        }
      />

      <main className="max-w-7xl w-full mx-auto px-6 md:px-8 py-12 flex-grow">
        {isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 h-96 rounded-[2rem] bg-surface-container-low animate-pulse" />
            <div className="lg:col-span-4 h-96 rounded-[2rem] bg-surface-container-low animate-pulse" />
          </div>
        )}

        {isError && (
          <div className="rounded-[2rem] bg-red-50 border border-red-200 p-10 text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-black text-red-900 mb-2">Meal plan unavailable</h2>
            <p className="text-sm text-red-700 mb-6">{error?.message || "This plan could not be loaded."}</p>
            <button
              type="button"
              onClick={() => navigate(constants.route.discovery)}
              className="px-6 py-3 rounded-2xl bg-primary text-white font-bold text-sm"
            >
              Explore Other Kitchens
            </button>
          </div>
        )}

        {plan && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Plan Details */}
            <div className="lg:col-span-8 space-y-10">
              <section className="relative rounded-[2rem] overflow-hidden">
                <div className="h-72 md:h-96 w-full overflow-hidden">
                  <img className="w-full h-full object-cover" src={planImg} alt={plan.title} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  {kitchen && (
                    <span className="inline-block mb-3 bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-white/30">
                      {kitchen.kitchenName} · FSSAI {kitchen.fssaiNumber || "Verified"}
                    </span>
                  )}
                  <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">{plan.title}</h1>
                  {plan.description && <p className="text-white/85 mt-2 text-base">{plan.description}</p>}
                </div>
              </section>

              {/* Quick Stats */}
              <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: "restaurant", label: "Meal Slot", value: plan.mealSlot.toUpperCase() },
                  { icon: "local_fire_department", label: "Spice Level", value: SPICE_LABELS[plan.spiceLevel] || "Medium" },
                  { icon: "opacity", label: "Oil Level", value: OIL_LABELS[plan.oilLevel] || "Low Oil" },
                  { icon: "restaurant_menu", label: "Cuisine", value: plan.cuisineType },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-surface-container-lowest border border-outline-variant/20 rounded-[1.5rem] p-5 text-center space-y-2"
                  >
                    <span className="material-symbols-outlined text-primary text-2xl">{stat.icon}</span>
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                      {stat.label}
                    </p>
                    <p className="font-black text-on-surface text-sm">{stat.value}</p>
                  </div>
                ))}
              </section>

              {/* What's in Your Thali */}
              <section className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
                <h2 className="text-xl font-black flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-primary">lunch_dining</span>
                  What&apos;s in Your Thali
                </h2>
                <div className="flex flex-wrap gap-3 mb-6">
                  {plan.mealComponents?.rotiCount > 0 && (
                    <AttributeChip label={`${plan.mealComponents.rotiCount} Fresh Rotis`} />
                  )}
                  {(plan.mealComponents?.extras || []).map((item) => (
                    <AttributeChip key={item} label={item} />
                  ))}
                  <AttributeChip label={plan.dietType.replace(/_/g, " ").toUpperCase()} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <InfoRow icon="timer" label="Durations" value={`${(plan.allowedDurations || [7, 15, 30]).join(" / ")} days`} />
                  <InfoRow icon="people" label="Slot Capacity" value={`${plan.maxOrdersPerSlot} tiffins/slot`} />
                  <InfoRow icon="skip_next" label="1-Click Skip" value={plan.allowSkip ? "Allowed before cutoff" : "Not Allowed"} />
                  <InfoRow icon="pause_circle" label="Pause Plan" value={plan.allowPause ? "Allowed" : "Not Allowed"} />
                </div>
              </section>

              {/* Weekly Rotating Menu */}
              {plan.weeklyMenus?.length > 0 && (
                <section className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
                  <h2 className="text-xl font-black flex items-center gap-2 mb-6">
                    <span className="material-symbols-outlined text-primary">event_note</span>
                    Weekly Rotating Menu
                  </h2>
                  <div className="space-y-3">
                    {plan.weeklyMenus.map((entry) => (
                      <div key={entry.id} className="flex items-center gap-4 group">
                        <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary border border-primary/10 flex flex-col items-center justify-center font-black text-xs shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                          <span>{DAY_NAMES[entry.dayOfWeek] || "Day"}</span>
                          <span className="text-[9px] font-bold uppercase opacity-75">{entry.mealSlot}</span>
                        </div>
                        <div className="flex-1 bg-surface-container-low rounded-2xl px-5 py-4 text-sm font-semibold text-on-surface flex items-center justify-between gap-4">
                          <span>{(entry.itemsJson || []).join(", ") || "Chef's daily home-cooked thali"}</span>
                          {entry.caloriesEst && (
                            <span className="text-xs text-on-surface-variant shrink-0">{entry.caloriesEst} kcal</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Special Tags */}
              {plan.specialTags?.length > 0 && (
                <section className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
                  <h2 className="text-xl font-black flex items-center gap-2 mb-6">
                    <span className="material-symbols-outlined text-primary">star</span>
                    Special Tags & Lifestyle
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {plan.specialTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-5 py-2.5 rounded-2xl border-2 bg-secondary/5 border-secondary/20 text-secondary font-bold text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right: Sticky Purchase Panel */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="bg-white rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.07)] border border-outline-variant/10 overflow-hidden">
                  <div className="bg-primary p-6 text-on-primary">
                    <h3 className="text-xl font-black">Subscribe or Try First</h3>
                    <p className="text-sm opacity-80 mt-1">Exact GST & total calculated at checkout</p>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-on-surface-variant">Per Meal Rate</span>
                        <span className="font-black">{formatInr(plan.dailyPricePaise)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-on-surface-variant">Delivery Fee</span>
                        <span className="text-secondary font-bold">
                          {plan.deliveryFeePerMealPaise > 0 ? `${formatInr(plan.deliveryFeePerMealPaise)}/meal` : "FREE"}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-on-surface-variant">Minimum Plan</span>
                        <span className="font-bold">{minDuration} days</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-on-surface-variant">GST (CGST Sec 9(5))</span>
                        <span className="font-bold">5%</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => goToCheckout(false)}
                      className="w-full bg-primary py-5 rounded-2xl text-on-primary font-black text-base shadow-lg hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-3"
                    >
                      Continue to Subscription
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>

                    {plan.trialPricePaise !== null && (
                      <button
                        type="button"
                        onClick={() => goToCheckout(true)}
                        className="w-full py-3.5 rounded-2xl text-primary font-bold text-sm border-2 border-primary/25 hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
                      >
                        <span className="material-symbols-outlined text-sm">science</span>
                        Start {plan.trialDays}-Day Paid Trial — {formatInr(plan.trialPricePaise)}
                      </button>
                    )}

                    <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant/70 font-medium">
                      <span className="material-symbols-outlined text-sm">lock</span>
                      Razorpay UPI / Cards · GST Tax Invoice Included
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default memo(PlanDescription);
