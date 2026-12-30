import { memo } from "react";

import { useFormContext } from "react-hook-form";

const MEAL_TYPES = ["Lunch", "Dinner", "Both"];
const CUISINES = ["North Indian", "South Indian", "Gujarati", "Maharashtrian", "Jain", "Mixed", "Custom"];

const BasicInfoStep = () => {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const mealType = watch("mealType");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Plan Name</label>
          <input
            className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
            placeholder="e.g. Monthly Veg Lunch Plan"
            type="text"
            {...register("planName")}
          />
          {errors.planName && <p className="text-xs font-bold text-error ml-1">{errors.planName.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Plan Description</label>
          <textarea
            className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none min-h-[120px]"
            placeholder="Short description (home-style, low oil, freshly made phulkas, etc.)"
            {...register("description")}
          />
          {errors.description && <p className="text-xs font-bold text-error ml-1">{errors.description.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Meal Slot</label>
            <div className="flex gap-2">
              {MEAL_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setValue("mealType", type, { shouldValidate: true })}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                    mealType === type
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Cuisine Type</label>
            <select
              className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none appearance-none"
              {...register("cuisineType")}
            >
              {CUISINES.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(BasicInfoStep);
