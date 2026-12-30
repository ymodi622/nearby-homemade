import { memo, useState } from "react";

import { useFormContext } from "react-hook-form";

import { DAYS_OF_WEEK } from "./planSchema";

const PREDEFINED_EXTRAS = ["1 Sabzi", "2 Sabzi", "Dal", "Rice", "Salad", "Raita", "Sweet"];

const MenuStep = () => {
  const { register, watch, setValue } = useFormContext();
  const [customItem, setCustomItem] = useState("");

  const menuType = watch("menuType");
  const mealComponents = watch("mealComponents");

  const updateRotiCount = (delta) => {
    setValue("mealComponents.rotiCount", Math.max(0, (mealComponents?.rotiCount || 0) + delta), { shouldValidate: true });
  };

  const toggleExtra = (comp) => {
    const extras = mealComponents?.extras || [];
    const next = extras.includes(comp) ? extras.filter((item) => item !== comp) : [...extras, comp];
    setValue("mealComponents.extras", next, { shouldValidate: true });
  };

  const addCustomItem = () => {
    const trimmed = customItem.trim();
    if (!trimmed) return;
    const extras = mealComponents?.extras || [];
    if (!extras.includes(trimmed)) {
      setValue("mealComponents.extras", [...extras, trimmed], { shouldValidate: true });
    }
    setCustomItem("");
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex gap-4 p-1 bg-surface-container-low rounded-2xl">
        <button
          type="button"
          onClick={() => setValue("menuType", "Fixed")}
          className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
            menuType === "Fixed" ? "bg-white text-primary shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          <span className="material-symbols-outlined text-xl">calendar_view_week</span>
          Weekly Menu
        </button>
        <button
          type="button"
          onClick={() => setValue("menuType", "Dynamic")}
          className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
            menuType === "Dynamic" ? "bg-white text-primary shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          <span className="material-symbols-outlined text-xl">auto_awesome</span>
          Dynamic Choice
        </button>
      </div>

      <div className="space-y-8">
        <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
          <h4 className="text-lg font-black flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary">lunch_dining</span>
            Common Meal Components
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
                <span className="font-bold text-sm">Roti Count</span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => updateRotiCount(-1)}
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-primary/5 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">remove</span>
                  </button>
                  <span className="font-black text-lg w-6 text-center">{mealComponents?.rotiCount ?? 0}</span>
                  <button
                    type="button"
                    onClick={() => updateRotiCount(1)}
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-primary/5 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {PREDEFINED_EXTRAS.map((comp) => (
                  <button
                    key={comp}
                    type="button"
                    onClick={() => toggleExtra(comp)}
                    className={`px-4 py-2 rounded-full border text-xs font-bold transition-all ${
                      mealComponents?.extras?.includes(comp)
                        ? "bg-primary text-white border-primary shadow-md"
                        : "bg-white border-outline-variant/30 text-on-surface-variant hover:border-primary"
                    }`}
                  >
                    {comp}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant ml-1">Add Manual Item</label>
              <div className="flex gap-2">
                <input
                  className="flex-1 bg-surface-container-low border-2 border-transparent focus:border-primary rounded-2xl px-4 py-3 text-sm outline-none transition-all"
                  placeholder="e.g. Pickle, Papad, Chaas..."
                  value={customItem}
                  onChange={(e) => setCustomItem(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomItem();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={addCustomItem}
                  className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg active:scale-90 transition-all"
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
              <p className="text-[10px] text-on-surface-variant italic">These items will be listed as permanent parts of your thali.</p>
            </div>
          </div>
        </div>

        {menuType === "Fixed" ? (
          <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
            <h4 className="text-lg font-black flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">event_note</span>
              Weekly Rotating Schedule
            </h4>
            <div className="space-y-4">
              {DAYS_OF_WEEK.map((day) => (
                <div key={day} className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary border border-primary/10 flex items-center justify-center font-black text-sm transition-all group-hover:bg-primary group-hover:text-white group-hover:shadow-lg">
                    {day}
                  </div>
                  <input
                    className="flex-1 bg-surface-container-low border-2 border-transparent focus:border-primary focus:bg-white rounded-2xl px-6 py-4 text-sm font-semibold outline-none transition-all"
                    placeholder={`What's on the menu for ${day}?`}
                    {...register(`weeklyMenu.${day}`)}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-8 bg-primary/5 border-2 border-dashed border-primary/20 rounded-[2rem] text-center">
            <span className="material-symbols-outlined text-4xl text-primary mb-4">auto_awesome</span>
            <p className="text-on-surface font-bold mb-2">Dynamic Selection Mode</p>
            <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
              Customers will see a &quot;Fresh Daily Menu&quot; tag. Update your menu before cutoff in Menu Management.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(MenuStep);
