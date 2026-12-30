import { memo, useEffect, useMemo, useState } from "react";

import { Link, useNavigate, useSearchParams } from "react-router-dom";

import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import constants from "../../helpers/constants";
import { injectAssets } from "../../helpers/injectAssets";
import MEDIA from "../../helpers/media";
import { apiClient, queryClient, queryKeys, useApiQuery } from "../../helpers/queries";

const QUICK_TAGS = [
  "Low Oil",
  "Hot & Fresh",
  "Soft Phulkas",
  "Balanced Spice",
  "Great Portion",
  "Clean Packaging",
  "On Time",
  "Jain Friendly",
];

const METRIC_FIELDS = [
  { key: "tasteScore", label: "Taste & Authenticity", hints: ["Poor", "Below Avg", "Good", "Great", "Homestyle Perfection"] },
  { key: "oilScore", label: "Oil Level (Healthiness)", hints: ["Too Oily", "Slightly Oily", "Moderate", "Light", "Healthy & Light"] },
  { key: "hygieneScore", label: "Hygiene & Packaging", hints: ["Poor", "Fair", "Clean", "Very Clean", "Spotless & Sealed"] },
  { key: "portionScore", label: "Portion Size", hints: ["Too Small", "Small", "Adequate", "Filling", "Generous"] },
  { key: "punctualityScore", label: "On-Time Delivery", hints: ["Very Late", "Late", "Acceptable", "Prompt", "Right on Time"] },
];

const OVERALL_LABELS = {
  1: "Poor",
  2: "Could be better",
  3: "Good",
  4: "Great!",
  5: "Perfect!",
};

const Review = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedOrderId = searchParams.get("orderId") || "";

  const [selectedOrderId, setSelectedOrderId] = useState(preselectedOrderId);
  const [overallRating, setOverallRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [scores, setScores] = useState({
    tasteScore: 5,
    oilScore: 5,
    hygieneScore: 5,
    portionScore: 4,
    punctualityScore: 5,
  });
  const [selectedTags, setSelectedTags] = useState(["Hot & Fresh", "Low Oil"]);
  const [comment, setComment] = useState("");
  const [photoUrls, setPhotoUrls] = useState([]);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedReview, setSubmittedReview] = useState(null);

  useEffect(() => {
    injectAssets();
  }, []);

  const { data: eligibleData, isLoading } = useApiQuery(queryKeys.eligibleReviewOrders, "/reviews/eligible-orders");
  const eligibleOrders = useMemo(() => eligibleData?.orders || [], [eligibleData]);
  const unreviewedOrders = useMemo(() => eligibleOrders.filter((o) => !o.hasReview), [eligibleOrders]);

  useEffect(() => {
    if (!selectedOrderId && unreviewedOrders.length > 0) {
      setSelectedOrderId(unreviewedOrders[0].id);
    }
  }, [selectedOrderId, unreviewedOrders]);

  const activeOrder = useMemo(
    () => eligibleOrders.find((o) => o.id === selectedOrderId) || unreviewedOrders[0] || null,
    [eligibleOrders, selectedOrderId, unreviewedOrders]
  );

  const toggleTag = (tag) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : prev.length < 8 ? [...prev, tag] : prev));
  };

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setErrorMessage("");
    setUploadingPhoto(true);
    try {
      const presign = await apiClient.post("/reviews/photo/presign", {
        fileName: file.name,
        contentType: file.type || "image/jpeg",
      });
      await fetch(presign.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type || "image/jpeg" },
        body: file,
      });
      setPhotoUrls((prev) => [...prev, presign.publicUrl].slice(0, 4));
    } catch (err) {
      setErrorMessage(err?.message || "Could not upload meal photo. You can still submit without a photo.");
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!activeOrder || activeOrder.hasReview) return;
    setErrorMessage("");
    setSubmitting(true);
    try {
      const res = await apiClient.post("/reviews", {
        dailyOrderId: activeOrder.id,
        overallRating,
        ...scores,
        tags: selectedTags,
        comment: comment.trim() || undefined,
        photoUrls,
      });
      setSubmittedReview(res);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.eligibleReviewOrders }),
        queryClient.invalidateQueries({ queryKey: queryKeys.myReviews }),
        queryClient.invalidateQueries({ queryKey: queryKeys.kitchenReviews(activeOrder.providerId) }),
      ]);
    } catch (err) {
      setErrorMessage(err?.message || "Failed to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FFF8F1] font-manrope text-[#1E1B17] min-h-screen antialiased">
      <Header
        rightAddon={
          <div className="flex items-center gap-4 text-[#8E4E14]">
            <Link
              to={constants.route.notifications}
              className="p-2 rounded-full hover:bg-primary/10 transition-colors"
              aria-label="Notifications"
            >
              <span className="material-symbols-outlined">notifications</span>
            </Link>
            <Link
              to={constants.route.dashboard}
              className="px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs hover:bg-primary/20 transition-colors"
            >
              My Meals
            </Link>
          </div>
        }
      />

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
            <span className="material-symbols-outlined text-sm font-black">verified</span>
            Verified Order-Linked Review
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-[#1E1B17]">
            How was your <br />
            <span className="text-primary italic">homemade feast?</span>
          </h1>
          <p className="text-on-surface-variant max-w-lg mx-auto font-medium opacity-80">
            Structured ratings across taste, oil, hygiene, portion, and punctuality help homemakers improve and keep our community trustworthy.
          </p>
        </div>

        {submittedReview ? (
          <div className="bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(142,78,20,0.08)] border border-[#8E4E14]/10 p-10 md:p-14 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-5xl">check_circle</span>
            </div>
            <h2 className="text-3xl font-black font-headline">Thank you for your verified review!</h2>
            <p className="text-on-surface-variant max-w-md mx-auto">
              Your structured feedback for <span className="font-bold text-on-surface">{activeOrder?.kitchenName}</span> has been published.
              Kitchen rating is now{" "}
              <span className="font-black text-primary">{submittedReview?.providerRating?.avgRating || overallRating} ★</span> (
              {submittedReview?.providerRating?.ratingCount || 1} verified reviews).
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate(constants.route.dashboard)}
                className="px-8 py-4 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:opacity-95"
              >
                Back to My Meals
              </button>
              <button
                type="button"
                onClick={() => navigate(constants.route.discovery)}
                className="px-8 py-4 rounded-2xl bg-surface-container-high text-on-surface font-bold hover:bg-surface-container-highest"
              >
                Explore Kitchens
              </button>
            </div>
          </div>
        ) : isLoading ? (
          <div className="bg-white rounded-[3rem] p-14 text-center text-on-surface-variant font-medium">
            Loading your delivered meals...
          </div>
        ) : !activeOrder ? (
          <div className="bg-white rounded-[3rem] p-12 text-center space-y-5 border border-[#8E4E14]/10">
            <span className="material-symbols-outlined text-5xl text-primary/60">ramen_dining</span>
            <h2 className="text-2xl font-black font-headline">No delivered meals waiting for review</h2>
            <p className="text-on-surface-variant max-w-md mx-auto text-sm">
              To keep ratings 100% authentic, reviews unlock automatically once a daily tiffin order is marked delivered.
            </p>
            <Link
              to={constants.route.dashboard}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-white font-bold text-sm"
            >
              Go to My Dashboard
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="relative bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(142,78,20,0.08)] border border-[#8E4E14]/5 overflow-hidden"
          >
            <div className="h-2 bg-gradient-to-r from-primary via-secondary to-primary-container" />

            <div className="p-8 md:p-14 space-y-10">
              {unreviewedOrders.length > 1 && (
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/60">
                    Select Delivered Order to Rate
                  </label>
                  <select
                    value={activeOrder.id}
                    onChange={(e) => setSelectedOrderId(e.target.value)}
                    className="w-full rounded-2xl bg-[#FFF8F1] border border-outline-variant/20 px-4 py-3 font-bold text-sm"
                  >
                    {unreviewedOrders.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.orderCode} · {o.kitchenName} ({o.planTitle}) · {o.deliveryDate} {o.mealSlot}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Order Header */}
              <div className="flex flex-col md:flex-row gap-6 items-center border-b border-outline-variant/10 pb-8">
                <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-xl shadow-primary/10 rotate-2 shrink-0">
                  <img src={MEDIA.THALI_NORTH} alt={activeOrder.planTitle} className="w-full h-full object-cover" />
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#8E4E14] mb-1">
                    Verified Order #{activeOrder.orderCode}
                  </p>
                  <h2 className="text-2xl font-black">{activeOrder.planTitle}</h2>
                  <p className="text-on-surface-variant font-medium text-sm">
                    {activeOrder.kitchenName} · {activeOrder.deliveryDate} ({activeOrder.mealSlot})
                  </p>
                </div>
              </div>

              {activeOrder.hasReview && (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4 text-sm text-amber-900 font-semibold">
                  You have already submitted a review for order #{activeOrder.orderCode}.
                </div>
              )}

              {errorMessage && (
                <div className="rounded-2xl bg-error/10 border border-error/20 px-5 py-4 text-sm text-error font-semibold">
                  {errorMessage}
                </div>
              )}

              {/* Overall Stars */}
              <section className="text-center space-y-4">
                <label className="text-xs font-black tracking-[0.2em] uppercase text-[#8E4E14]/60">
                  Rate your overall experience
                </label>
                <div className="flex justify-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setOverallRating(star)}
                      className="p-1 group transition-all"
                      aria-label={`Rate ${star} stars`}
                    >
                      <span
                        className={`material-symbols-outlined text-5xl md:text-6xl transition-all duration-300 ${
                          star <= (hoverRating || overallRating) ? "text-primary" : "text-outline-variant/30"
                        }`}
                        style={{
                          fontVariationSettings: star <= (hoverRating || overallRating) ? "'FILL' 1" : "'FILL' 0",
                          transform: star <= (hoverRating || overallRating) ? "scale(1.1)" : "scale(1)",
                        }}
                      >
                        star
                      </span>
                    </button>
                  ))}
                </div>
                <p className="font-black text-primary text-xl tracking-tight">{OVERALL_LABELS[overallRating]}</p>
              </section>

              {/* 5 Structured Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                {METRIC_FIELDS.map((metric) => {
                  const val = scores[metric.key];
                  return (
                    <section key={metric.key} className="space-y-3">
                      <div className="flex justify-between items-baseline">
                        <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/70">
                          {metric.label}
                        </label>
                        <span className="text-xs font-bold text-primary">
                          {val}/5 · {metric.hints[val - 1]}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={val}
                        onChange={(e) => setScores((prev) => ({ ...prev, [metric.key]: Number(e.target.value) }))}
                        className="w-full h-2 bg-[#F2E8DF] rounded-full appearance-none cursor-pointer accent-primary"
                      />
                    </section>
                  );
                })}
              </div>

              {/* Quick Tags */}
              <section className="space-y-4">
                <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/60">
                  What stood out?
                </label>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TAGS.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        type="button"
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-4 py-2 rounded-full border text-xs font-bold transition-all ${
                          active
                            ? "bg-primary text-white border-primary shadow-sm"
                            : "border-outline-variant/25 text-on-surface hover:border-primary/40"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Optional Photo Upload */}
              <section className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/60 block">
                  Add a Meal Photo (Optional)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FFF8F1] border border-outline-variant/20 text-xs font-bold text-primary cursor-pointer hover:bg-primary/10 transition-colors">
                    <span className="material-symbols-outlined text-base">add_a_photo</span>
                    {uploadingPhoto ? "Uploading..." : "Upload Photo"}
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" disabled={uploadingPhoto} />
                  </label>
                  {photoUrls.map((url, idx) => (
                    <div key={url} className="relative w-14 h-14 rounded-xl overflow-hidden border border-outline-variant/20">
                      <img src={url} alt={`Meal ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </section>

              {/* Comment */}
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#8E4E14] text-lg">edit_note</span>
                  <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/60">
                    Share more details (Optional)
                  </label>
                </div>
                <textarea
                  rows="4"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about the taste, oiliness, rotis, packaging, or delivery punctuality..."
                  className="w-full bg-[#FFF8F1] border-2 border-transparent rounded-[2rem] p-6 focus:border-primary/20 focus:bg-white outline-none transition-all font-medium placeholder:text-on-surface-variant/40"
                />
              </section>

              <button
                type="submit"
                disabled={submitting || activeOrder.hasReview}
                className="w-full py-5 bg-primary text-white font-black text-lg rounded-[2rem] shadow-2xl shadow-primary/30 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 transition-all flex items-center justify-center gap-3 group"
              >
                {submitting ? "Submitting Review..." : "Submit Verified Review"}
                <span className="material-symbols-outlined font-black group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>
        )}

        <div className="mt-10 text-center flex items-center justify-center gap-4 text-on-surface-variant/60">
          <div className="h-px w-12 bg-outline-variant/20" />
          <span className="text-xs font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified_user
            </span>
            100% verified order-linked community reviews
          </span>
          <div className="h-px w-12 bg-outline-variant/20" />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default memo(Review);
