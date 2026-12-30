import { memo, useState } from "react";

import { useFormContext } from "react-hook-form";

const SPICE_LEVELS = ["Mild", "Medium", "Spicy"];
const OIL_LEVELS = ["Low", "Medium", "High"];
const SPECIAL_TAGS = ["Pure Veg", "Jain Food", "No Onion-Garlic", "High Protein", "Satvik", "Diabetic Friendly"];

const AttributesStep = () => {
  const { watch, setValue } = useFormContext();
  const [customTag, setCustomTag] = useState("");

  const spiceLevel = watch("spiceLevel");
  const oilLevel = watch("oilLevel");
  const specialTags = watch("specialTags") || [];

  const toggleTag = (tag) => {
    const next = specialTags.includes(tag) ? specialTags.filter((t) => t !== tag) : [...specialTags, tag];
    setValue("specialTags", next);
  };

  const addCustomTag = () => {
    const trimmed = customTag.trim();
    if (!trimmed) return;
    if (!specialTags.includes(trimmed)) {
      setValue("specialTags", [...specialTags, trimmed]);
    }
    setCustomTag("");
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-primary text-white p-8 rounded-[2.5rem] shadow-xl shadow-primary/20 flex items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
          <span className="material-symbols-outlined text-3xl">verified</span>
        </div>
        <div>
          <h3 className="text-2xl font-black mb-1">Food Signature (USP)</h3>
          <p className="text-white/80 text-sm">Personalize your cooking style so TiffinAI matches you with the right subscribers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        <div className="space-y-4">
          <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">local_fire_department</span> Spice Level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {SPICE_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setValue("spiceLevel", level)}
                className={`py-4 rounded-2xl font-bold text-xs transition-all ${
                  spiceLevel === level ? "bg-primary text-white shadow-lg" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">opacity</span> Oil Level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {OIL_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setValue("oilLevel", level)}
                className={`py-4 rounded-2xl font-bold text-xs transition-all ${
                  oilLevel === level ? "bg-primary text-white shadow-lg" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant block">Special Tags & Lifestyle</label>
        <div className="flex flex-wrap gap-3">
          {SPECIAL_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={`px-5 py-3 rounded-2xl border-2 font-bold transition-all ${
                specialTags.includes(tag)
                  ? "bg-secondary text-white border-secondary shadow-lg shadow-secondary/20"
                  : "bg-white border-outline-variant/20 text-on-surface-variant hover:border-secondary/40"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="max-w-md bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/20">
          <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant ml-1 block mb-3">Add Custom Tag</label>
          <div className="flex gap-2">
            <input
              className="flex-1 bg-surface-container-low border-2 border-transparent focus:border-secondary rounded-2xl px-4 py-3 text-sm outline-none transition-all"
              placeholder="e.g. Cold-Pressed Oil, Desi Ghee..."
              value={customTag}
              onChange={(e) => setCustomTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustomTag();
                }
              }}
            />
            <button
              type="button"
              onClick={addCustomTag}
              className="px-6 rounded-2xl bg-secondary text-white font-bold text-sm shadow-md active:scale-95 transition-all"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(AttributesStep);
