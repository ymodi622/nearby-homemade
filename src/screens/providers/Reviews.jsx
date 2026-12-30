import { memo } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/sidebar/Sidebar";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";

const STRUCTURED_METRICS = [
  { label: "Taste", score: 4.9 },
  { label: "Oil Level", score: 4.8 },
  { label: "Spice Accuracy", score: 4.7 },
  { label: "Portion Size", score: 4.5 },
  { label: "On-Time Delivery", score: 4.9 },
];

const REVIEWS = [
  {
    id: "REV-101",
    customer: "Rahul Kapoor",
    date: "Yesterday · Lunch",
    rating: 5.0,
    tags: ["Low Oil", "Hot & Fresh", "Soft Phulkas"],
    comment: "Felt just like home-cooked dal tadka and bhindi. Zero heaviness after lunch.",
  },
  {
    id: "REV-102",
    customer: "Sanya Malhotra",
    date: "2 days ago · Lunch",
    rating: 4.6,
    tags: ["Jain Friendly", "On Time"],
    comment: "Loved the 3-day trial box! Clean packaging and exact Jain preparation as requested.",
  },
];

const Reviews = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      <Sidebar navItems={PROVIDER_NAV_ITEMS} activeTab="reviews" onTabChange={(id) => handleProviderTabChange(navigate, id)} />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <header className="mb-10 pt-12 lg:pt-0">
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
              Quality <span className="italic font-serif text-secondary">Reviews</span>
            </h1>
            <p className="text-on-surface-variant font-body text-base">
              Verified order-linked feedback across taste, oil, spice, portion, and punctuality.
            </p>
          </header>

          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
            {STRUCTURED_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-white/80 backdrop-blur-xl rounded-[1.75rem] p-5 border border-white shadow-warm-sm text-center"
              >
                <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{metric.label}</p>
                <p className="text-3xl font-black font-headline text-primary mt-2">{metric.score}</p>
                <p className="text-[11px] text-on-surface-variant">out of 5.0</p>
              </div>
            ))}
          </section>

          <section className="space-y-4">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 border border-white shadow-warm-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold font-headline text-lg text-on-surface">{review.customer}</h3>
                    <p className="text-xs text-on-surface-variant">{review.date}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full font-black text-xs">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    {review.rating.toFixed(1)}
                  </div>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">{review.comment}</p>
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
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
};

export default memo(Reviews);
