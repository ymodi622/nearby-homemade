import { memo } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/sidebar/Sidebar";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";
import { queryKeys, useApiQuery } from "../../helpers/queries";

const Reviews = () => {
  const navigate = useNavigate();
  const { data, isLoading, error } = useApiQuery(queryKeys.providerReviews(), "/provider/reviews");

  const aggregate = data?.aggregate;
  const scores = aggregate?.structuredScores || {};
  const insights = data?.insights || [];
  const reviews = data?.reviews || [];

  const structuredMetrics = [
    { label: "Taste", score: scores.taste ?? 0 },
    { label: "Oil Level", score: scores.oil ?? 0 },
    { label: "Hygiene", score: scores.hygiene ?? 0 },
    { label: "Portion Size", score: scores.portion ?? 0 },
    { label: "On-Time Delivery", score: scores.punctuality ?? 0 },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      <Sidebar navItems={PROVIDER_NAV_ITEMS} activeTab="reviews" onTabChange={(id) => handleProviderTabChange(navigate, id)} />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <header className="mb-8 pt-12 lg:pt-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Quality <span className="italic font-serif text-secondary">Reviews</span>
              </h1>
              <p className="text-on-surface-variant font-body text-base">
                Verified order-linked feedback across taste, oil, hygiene, portion, and punctuality.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl px-5 py-3 border border-white shadow-warm-sm flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <div>
                <p className="text-2xl font-black font-headline leading-none">
                  {aggregate?.ratingCount ? Number(aggregate.avgRating).toFixed(2) : "—"}
                </p>
                <p className="text-[11px] font-bold text-on-surface-variant">
                  {aggregate?.ratingCount ?? 0} verified reviews
                </p>
              </div>
            </div>
          </header>

          {error && (
            <div className="mb-6 rounded-2xl bg-error/10 border border-error/20 p-4 text-sm text-error font-semibold">
              {error?.message || "Could not load kitchen reviews."}
            </div>
          )}

          {/* 5 Structured Metrics */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            {structuredMetrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-white/80 backdrop-blur-xl rounded-[1.75rem] p-5 border border-white shadow-warm-sm text-center"
              >
                <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{metric.label}</p>
                <p className="text-3xl font-black font-headline text-primary mt-2">
                  {metric.score > 0 ? metric.score.toFixed(1) : "—"}
                </p>
                <p className="text-[11px] text-on-surface-variant">out of 5.0</p>
              </div>
            ))}
          </section>

          {/* Actionable Quality Insights */}
          {insights.length > 0 && (
            <section className="mb-8 bg-secondary/10 border border-secondary/20 rounded-[1.75rem] p-5 space-y-2">
              <div className="flex items-center gap-2 text-secondary font-black text-xs uppercase tracking-widest">
                <span className="material-symbols-outlined text-base">insights</span>
                Quality Insights
              </div>
              <ul className="space-y-1 text-sm text-on-surface font-medium">
                {insights.map((tip) => (
                  <li key={tip}>• {tip}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Reviews Feed */}
          {isLoading ? (
            <div className="bg-white/80 rounded-[2rem] p-10 text-center text-on-surface-variant font-medium">
              Loading verified reviews...
            </div>
          ) : reviews.length === 0 ? (
            <div className="bg-white/80 rounded-[2rem] p-12 text-center border border-white space-y-3">
              <span className="material-symbols-outlined text-5xl text-outline">reviews</span>
              <h3 className="text-xl font-bold font-headline">No verified reviews yet</h3>
              <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                Reviews appear automatically as subscribers rate their delivered lunch and dinner tiffins.
              </p>
            </div>
          ) : (
            <section className="space-y-4">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 border border-white shadow-warm-sm space-y-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-bold font-headline text-lg text-on-surface">{review.customerName}</h3>
                      <p className="text-xs text-on-surface-variant">
                        {review.deliveryDate ? `${review.deliveryDate} · ${review.mealSlot}` : new Date(review.createdAt).toLocaleDateString("en-IN")}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-primary/10 text-primary px-3.5 py-1.5 rounded-full font-black text-xs">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                      {Number(review.overallRating).toFixed(1)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] font-bold text-on-surface-variant bg-surface-container-low rounded-2xl p-3">
                    <span>Taste: {review.tasteScore}/5</span>
                    <span>Oil: {review.oilScore}/5</span>
                    <span>Hygiene: {review.hygieneScore}/5</span>
                    <span>Portion: {review.portionScore}/5</span>
                    <span>On-Time: {review.punctualityScore}/5</span>
                  </div>

                  {review.comment && <p className="text-sm text-on-surface leading-relaxed">{review.comment}</p>}

                  {review.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {review.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-secondary/10 text-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {review.photoUrls?.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {review.photoUrls.map((url) => (
                        <img key={url} src={url} alt="Customer meal" className="w-16 h-16 rounded-xl object-cover border border-outline-variant/20" />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default memo(Reviews);
