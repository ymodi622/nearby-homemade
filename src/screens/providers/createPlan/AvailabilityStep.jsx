import { memo } from "react";

import { useFormContext } from "react-hook-form";

import { DAYS_OF_WEEK } from "./planSchema";

const DAY_LABELS = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

const AvailabilityStep = () => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const availableDays = watch("availableDays") || [];
  const allowSkip = watch("allowSkip");
  const allowPause = watch("allowPause");
  const isPaused = watch("isPaused");

  const toggleDay = (day) => {
    const next = availableDays.includes(day) ? availableDays.filter((d) => d !== day) : [...availableDays, day];
    setValue("availableDays", next, { shouldValidate: true });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant ml-1">Weekly Availability</label>
          <div className="flex flex-col gap-3">
            {DAYS_OF_WEEK.map((day) => {
              const active = availableDays.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${
                    active ? "bg-primary/5 border-primary shadow-sm" : "bg-surface-container-lowest border-outline-variant/20 grayscale opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-[10px] ${
                        active ? "bg-primary text-white" : "bg-outline-variant/30 text-on-surface-variant"
                      }`}
                    >
                      {day.charAt(0)}
                    </div>
                    <span className="font-black text-on-surface">{DAY_LABELS[day]}</span>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      active ? "bg-primary border-primary" : "border-outline-variant"
                    }`}
                  >
                    {active && <span className="material-symbols-outlined text-white text-sm">check</span>}
                  </div>
                </button>
              );
            })}
          </div>
          {errors.availableDays && <p className="text-xs font-bold text-error ml-1">{errors.availableDays.message}</p>}
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant ml-1">Daily Slot Capacity</label>
            <div className="flex items-center gap-6 bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/10">
              <div className="w-16 h-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">groups</span>
              </div>
              <div className="flex-1">
                <input className="w-full bg-transparent text-4xl font-black outline-none" type="number" {...register("maxOrders")} />
                <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Max orders per slot</span>
              </div>
            </div>
            {errors.maxOrders && <p className="text-xs font-bold text-error ml-1">{errors.maxOrders.message}</p>}
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] border border-outline-variant/20 space-y-6">
            <h4 className="text-lg font-black">Plan Flexibility</h4>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl cursor-pointer hover:bg-surface-container-high transition-all">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary">skip_next</span>
                  <span className="text-sm font-black">Allow 1-click skip before cutoff</span>
                </div>
                <input
                  type="checkbox"
                  checked={allowSkip}
                  onChange={() => setValue("allowSkip", !allowSkip)}
                  className="w-6 h-6 rounded-lg accent-primary"
                />
              </label>
              <label className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl cursor-pointer hover:bg-surface-container-high transition-all">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary">pause_circle</span>
                  <span className="text-sm font-black">Allow pausing subscription</span>
                </div>
                <input
                  type="checkbox"
                  checked={allowPause}
                  onChange={() => setValue("allowPause", !allowPause)}
                  className="w-6 h-6 rounded-lg accent-primary"
                />
              </label>
            </div>
          </div>

          <div className="p-8 border-2 border-dashed border-red-200 bg-red-50/30 rounded-[2.5rem] flex items-center justify-between">
            <div>
              <span className="font-black text-on-surface block mb-1">Temporary Pause</span>
              <p className="text-[10px] text-on-surface-variant max-w-[180px]">Take this plan offline temporarily without deleting it.</p>
            </div>
            <button
              type="button"
              onClick={() => setValue("isPaused", !isPaused)}
              className={`w-16 h-10 rounded-full transition-all flex items-center p-1.5 ${isPaused ? "bg-red-500" : "bg-outline-variant/30"}`}
            >
              <div className={`w-7 h-7 rounded-full bg-white shadow-xl transition-all ${isPaused ? "translate-x-6" : "translate-x-0"}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(AvailabilityStep);
