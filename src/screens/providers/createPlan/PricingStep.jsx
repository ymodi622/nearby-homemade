import { memo } from "react";

import { useFormContext } from "react-hook-form";

const PricingStep = () => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const trialAvailable = watch("trialAvailable");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Daily Price (₹)</label>
          <input
            className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
            placeholder="e.g. 130"
            type="number"
            {...register("dailyPrice")}
          />
          {errors.dailyPrice && <p className="text-xs font-bold text-error ml-1">{errors.dailyPrice.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Weekly Price (₹)</label>
          <input
            className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
            placeholder="e.g. 850"
            type="number"
            {...register("weeklyPrice")}
          />
          {errors.weeklyPrice && <p className="text-xs font-bold text-error ml-1">{errors.weeklyPrice.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Monthly Price (₹)</label>
          <input
            className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
            placeholder="e.g. 3499"
            type="number"
            {...register("monthlyPrice")}
          />
          {errors.monthlyPrice && <p className="text-xs font-bold text-error ml-1">{errors.monthlyPrice.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Min Duration</label>
          <select
            className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none appearance-none"
            {...register("minDuration")}
          >
            <option value="7 days">7 days</option>
            <option value="15 days">15 days</option>
            <option value="30 days">30 days</option>
          </select>
        </div>
      </div>

      <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-on-surface">3-Day Paid Trial Availability</h4>
            <p className="text-sm text-on-surface-variant">Let new subscribers try your kitchen for 3 days before committing</p>
          </div>
          <button
            type="button"
            onClick={() => setValue("trialAvailable", !trialAvailable, { shouldValidate: true })}
            className={`w-14 h-8 rounded-full transition-all flex items-center p-1 ${trialAvailable ? "bg-primary" : "bg-outline-variant/30"}`}
          >
            <div className={`w-6 h-6 rounded-full bg-white shadow-sm transition-all ${trialAvailable ? "translate-x-6" : "translate-x-0"}`} />
          </button>
        </div>

        {trialAvailable && (
          <div className="space-y-2 animate-in zoom-in-95 duration-300">
            <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Trial Price per Meal (₹)</label>
            <input
              className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
              placeholder="e.g. 99"
              type="number"
              {...register("trialPrice")}
            />
            {errors.trialPrice && <p className="text-xs font-bold text-error ml-1">{errors.trialPrice.message}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(PricingStep);
