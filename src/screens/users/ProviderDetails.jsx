import { memo, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import { useAuth } from "../../Context";
import constants from "../../helpers/constants";
import { injectAssets } from "../../helpers/injectAssets";
import MEDIA from "../../helpers/media";
import { queryKeys, useApiQuery } from "../../helpers/queries";

const SPICE_LABELS = { 1: "Mild", 2: "Medium", 3: "Spicy", 4: "Extra Spicy" };
const OIL_LABELS = { 1: "Low Oil", 2: "Medium Oil", 3: "Rich" };

function formatInr(paise) {
  return `₹${Math.round((paise || 0) / 100).toLocaleString("en-IN")}`;
}

function formatCutoff(timeStr) {
  if (!timeStr) return "—";
  const [h, m] = timeStr.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hr12 = h % 12 || 12;
  return `${hr12}:${String(m || 0).padStart(2, "0")} ${ampm} IST`;
}

const ProviderDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    injectAssets();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const { data, isLoading, isError, error } = useApiQuery(queryKeys.kitchen(id), `/kitchens/${id}`, {
    enabled: Boolean(id),
  });

  const { data: reviewsData } = useApiQuery(queryKeys.kitchenReviews(id), `/kitchens/${id}/reviews`, {
    enabled: Boolean(id),
  });

  const kitchen = data?.kitchen;
  const plans = data?.plans ?? [];
  const verifiedReviews = reviewsData?.reviews ?? [];

  const structuredEntries = Object.entries(kitchen?.structuredScores || {});

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Header
        rightAddon={
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(constants.route.discovery)}
              className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              All Kitchens
            </button>
            {isAuthenticated && (
              <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
                <div className="text-right hidden sm:block">
                  <p className="text-[11px] font-bold text-on-surface">{user?.fullName || "My Account"}</p>
                </div>
                <div
                  onClick={() => navigate(constants.route.dashboard)}
                  className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors"
                >
                  <img className="w-full h-full object-cover" alt="User avatar" src={MEDIA.AVATAR_USER} />
                </div>
              </div>
            )}
          </div>
        }
      />

      <main className="max-w-7xl w-full mx-auto px-6 md:px-8 py-12 space-y-16 flex-grow">
        {isLoading && (
          <div className="space-y-8">
            <div className="h-72 rounded-[2rem] bg-surface-container-low animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 rounded-[2rem] bg-surface-container-low animate-pulse" />
              ))}
            </div>
          </div>
        )}

        {isError && (
          <div className="rounded-[2rem] bg-red-50 border border-red-200 p-10 text-center max-w-xl mx-auto">
            <span className="material-symbols-outlined text-5xl text-red-500 mb-3">storefront</span>
            <h2 className="text-2xl font-black text-red-900 mb-2">Kitchen not found</h2>
            <p className="text-sm text-red-700 mb-6">{error?.message || "This kitchen may be unavailable or pending verification."}</p>
            <button
              type="button"
              onClick={() => navigate(constants.route.discovery)}
              className="px-6 py-3 rounded-2xl bg-primary text-white font-bold text-sm"
            >
              Back to Discovery
            </button>
          </div>
        )}

        {kitchen && (
          <>
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-[2rem] bg-surface-container-low p-8 md:p-12">
              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                      verified
                    </span>
                    {kitchen.kitchenType === "homemaker" ? "FSSAI Verified Home Kitchen" : "FSSAI Verified Tiffin Partner"}
                  </span>
                  <div className="flex items-center gap-1 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
                    <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="font-bold text-sm">
                      {kitchen.ratingCount > 0 ? Number(kitchen.avgRating).toFixed(1) : "New"}
                    </span>
                    <span className="text-on-surface-variant text-xs">({kitchen.ratingCount} reviews)</span>
                  </div>
                  {kitchen.fssaiNumber && (
                    <span className="bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-on-surface-variant">
                      FSSAI: {kitchen.fssaiNumber}
                    </span>
                  )}
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-on-surface mb-4 tracking-tight leading-none">
                  {kitchen.kitchenName}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-on-surface-variant mb-8 font-medium text-sm">
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base text-primary">location_on</span>
                    {kitchen.city || "Local Service Area"} {kitchen.pincode ? `(${kitchen.pincode})` : ""} ·{" "}
                    {(kitchen.serviceRadiusMeters / 1000).toFixed(1)} km delivery radius
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base text-primary">schedule</span>
                    Lunch Cutoff: {formatCutoff(kitchen.lunchCutoffIst)} · Dinner Cutoff:{" "}
                    {formatCutoff(kitchen.dinnerCutoffIst)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold">Specialties & Cuisines</h3>
                    <div className="flex flex-wrap gap-2">
                      {(kitchen.cuisines?.length ? kitchen.cuisines : ["Home-Style Indian"]).map((cuisine) => (
                        <span
                          key={cuisine}
                          className="px-4 py-1.5 rounded-full bg-white text-primary border border-primary/15 text-xs font-bold"
                        >
                          {cuisine}
                        </span>
                      ))}
                    </div>
                    <p className="text-on-surface-variant leading-relaxed text-base">
                      Freshly cooked daily in small batches with strict cutoff discipline. Enjoy 1-click meal skip before
                      cutoff with instant carry-forward credits.
                    </p>
                  </div>
                  <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      className="w-full h-full object-cover"
                      alt={kitchen.kitchenName}
                      src={plans[0]?.imageUrls?.[0] || MEDIA.KITCHEN_INTERIOR}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Subscription Plans */}
            <section>
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-black mb-2">Meal Plans & 3-Day Trials</h2>
                  <p className="text-on-surface-variant">Select a plan to inspect the weekly rotating menu and checkout.</p>
                </div>
              </div>

              {plans.length === 0 ? (
                <div className="rounded-[2rem] bg-surface-container-low p-10 text-center text-on-surface-variant">
                  This kitchen has not published active meal plans yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {plans.map((plan, idx) => {
                    const featured = idx === 0;
                    const planImg = plan.imageUrls?.[0] || MEDIA.THALI_NORTH;
                    return (
                      <div
                        key={plan.id}
                        onClick={() => navigate(constants.getPlanRoute(plan.id))}
                        className={`${
                          featured
                            ? "bg-primary text-on-primary shadow-xl"
                            : "bg-surface-container-lowest text-on-surface border border-outline-variant/10 shadow-sm hover:shadow-xl"
                        } p-6 rounded-[2rem] relative overflow-hidden group cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex flex-col`}
                      >
                        {plan.trialPricePaise !== null && (
                          <div
                            className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                              featured ? "bg-white/20 backdrop-blur-md text-white" : "bg-primary/10 text-primary"
                            }`}
                          >
                            {plan.trialDays}-Day Trial {formatInr(plan.trialPricePaise)}
                          </div>
                        )}
                        <div className="h-40 mb-6 rounded-2xl overflow-hidden bg-black/10">
                          <img
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            alt={plan.title}
                            src={planImg}
                          />
                        </div>
                        <h4 className="text-xl font-bold mb-2">{plan.title}</h4>
                        <p
                          className={`text-sm mb-4 line-clamp-2 ${
                            featured ? "text-on-primary/85" : "text-on-surface-variant"
                          }`}
                        >
                          {plan.description ||
                            `${plan.dietType.replace(/_/g, " ")} · ${SPICE_LABELS[plan.spiceLevel] || "Medium"} · ${
                              OIL_LABELS[plan.oilLevel] || "Low Oil"
                            }`}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              featured ? "bg-white/15 text-white" : "bg-surface-container text-on-surface-variant"
                            }`}
                          >
                            {plan.mealSlot}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              featured ? "bg-white/15 text-white" : "bg-secondary/10 text-secondary"
                            }`}
                          >
                            {plan.dietType.replace(/_/g, " ")}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-auto">
                          <div>
                            <span className="text-2xl font-black">{formatInr(plan.dailyPricePaise)}</span>
                            <span
                              className={`text-xs block ${
                                featured ? "text-on-primary/75" : "text-on-surface-variant"
                              }`}
                            >
                              per meal (+5% GST)
                            </span>
                          </div>
                          <div
                            className={`${
                              featured
                                ? "bg-white text-primary"
                                : "bg-surface-container-high text-on-surface group-hover:bg-primary group-hover:text-white"
                            } px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1 transition-all`}
                          >
                            View Plan
                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Structured Trust Metrics */}
            {structuredEntries.length > 0 && (
              <section className="bg-surface-container-low rounded-[2rem] p-10 space-y-8">
                <h2 className="text-3xl font-black">Verified Quality Breakdown</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                  {structuredEntries.map(([metric, score]) => (
                    <div key={metric} className="bg-surface p-5 rounded-2xl text-center">
                      <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest block mb-2">
                        {metric}
                      </span>
                      <span className="text-2xl font-black text-primary">{Number(score).toFixed(1)}/5</span>
                    </div>
                  ))}
                </div>

                {verifiedReviews.length > 0 && (
                  <div className="space-y-4 pt-4 border-t border-outline-variant/15">
                    <h3 className="text-xl font-bold">Recent Verified Reviews ({verifiedReviews.length})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {verifiedReviews.slice(0, 6).map((rev) => (
                        <article key={rev.id} className="bg-surface rounded-2xl p-5 space-y-2 border border-outline-variant/10">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-bold text-sm">{rev.customerName}</p>
                              <p className="text-[11px] text-on-surface-variant">
                                {rev.deliveryDate ? `${rev.deliveryDate} · ${rev.mealSlot}` : "Verified Order"}
                              </p>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-black text-xs">
                              {Number(rev.overallRating).toFixed(1)} ★
                            </span>
                          </div>
                          {rev.comment && <p className="text-sm text-on-surface-variant leading-relaxed">{rev.comment}</p>}
                          {rev.tags?.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {rev.tags.map((tag) => (
                                <span key={tag} className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default memo(ProviderDetail);
