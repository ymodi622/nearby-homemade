import { memo } from "react";

import { useFormContext } from "react-hook-form";

const ReviewStep = () => {
  const { watch } = useFormContext();
  const data = watch();

  const priceBadge = data.monthlyPrice ? `₹${data.monthlyPrice} /mo` : `₹${data.dailyPrice || "0"} /meal`;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 space-y-6">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h2 className="text-3xl font-black text-on-surface mb-2">{data.planName || "Untitled Plan"}</h2>
            <p className="text-on-surface-variant">{data.description || "No description provided."}</p>
          </div>
          <div className="bg-primary text-white px-4 py-2 rounded-2xl font-black shadow-lg whitespace-nowrap">{priceBadge}</div>
        </div>

        <div className="h-px bg-outline-variant/20" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1 block">Meal Slot</label>
            <span className="font-bold">{data.mealType}</span>
          </div>
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1 block">Cuisine</label>
            <span className="font-bold">{data.cuisineType}</span>
          </div>
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1 block">Min Duration</label>
            <span className="font-bold">{data.minDuration}</span>
          </div>
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1 block">3-Day Trial</label>
            <span className="font-bold">{data.trialAvailable ? `Yes (₹${data.trialPrice || data.dailyPrice}/meal)` : "No"}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-bold text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">star</span>
              Food Signature
            </h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white rounded-full border text-xs font-bold">{data.spiceLevel} Spice</span>
              <span className="px-3 py-1 bg-white rounded-full border text-xs font-bold">{data.oilLevel} Oil</span>
              <span className="px-3 py-1 bg-white rounded-full border text-xs font-bold">{data.tasteStyle} Taste</span>
              {(data.specialTags || []).map((tag) => (
                <span key={tag} className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">lunch_dining</span>
              Daily Thali Contents
            </h4>
            <p className="text-sm font-medium">
              {data.mealComponents?.rotiCount ?? 0} Roti, {data.mealComponents?.rotiCount > 0 ? "Daily Sabzi, " : ""}
              {(data.mealComponents?.extras || []).join(", ")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-4 p-6 bg-yellow-50 rounded-3xl border border-yellow-200">
        <span className="material-symbols-outlined text-yellow-600">info</span>
        <p className="text-sm text-yellow-800 font-medium">
          Please review all details carefully. Pricing and GST breakdown (5% food GST under CGST Sec 9(5)) are verified server-side upon publish.
        </p>
      </div>
    </div>
  );
};

export default memo(ReviewStep);
