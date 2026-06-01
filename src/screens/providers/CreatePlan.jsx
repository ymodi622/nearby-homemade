import React, { memo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import StepWizard from "../../components/common/StepWizard";

const STEPS = [
  { id: "basic", title: "Basic Info", icon: "description", description: "Let's start with the basics of your tiffin plan." },
  { id: "pricing", title: "Pricing", icon: "payments", description: "Decide how you want to charge your subscribers." },
  { id: "menu", title: "Menu", icon: "restaurant_menu", description: "Configure the contents of your daily meals." },
  { id: "attributes", title: "Attributes", icon: "star", description: "Tell us about the ingredients and cooking style.", isUSP: true },
  { id: "availability", title: "Availability", icon: "event_available", description: "Set your production limits and flexibility." },
  { id: "media", title: "Media", icon: "photo_library", description: "Visuals help in building trust with customers." },
  { id: "review", title: "Review", icon: "task_alt", description: "Almost done! Double-check everything." },
];

const CreatePlan = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    planName: "",
    description: "",
    mealType: "Lunch",
    cuisineType: "North Indian",
    pricePerMeal: "",
    dailyPrice: "",
    weeklyPrice: "",
    monthlyPrice: "",
    minDuration: "7 days",
    trialAvailable: false,
    trialPrice: "",
    menuType: "Fixed", // Fixed or Dynamic
    weeklyMenu: {
      Mon: "",
      Tue: "",
      Wed: "",
      Thu: "",
      Fri: "",
      Sat: "",
      Sun: "",
    },
    mealComponents: {
      rotiCount: 3,
      extras: ["Dal", "Rice", "1 Sabzi"], // Predefined
    },
    customMealComponent: "",
    spiceLevel: "Medium",
    oilLevel: "Medium",
    tasteStyle: "Homely",
    healthLevel: "Healthy",
    specialTags: [],
    customTag: "",
    maxOrders: 20,
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    isPaused: false,
    allowSkip: true,
    allowPause: true,
    allowCustomization: ["Less oil", "Less spice"],
    images: Array(10).fill(null),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const newImages = [...formData.images];
      const nextIndex = newImages.indexOf(null);
      if (nextIndex !== -1) {
        newImages[nextIndex] = reader.result;
        handleInputChange("images", newImages);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (indexToRemove) => {
    const activeImages = formData.images.filter((img, idx) => idx !== indexToRemove && img !== null);
    const newImages = [...activeImages];
    while (newImages.length < 10) {
      newImages.push(null);
    }
    handleInputChange("images", newImages);
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const stepPercentage = ((currentStep + 1) / STEPS.length) * 100;

  const renderStepContent = () => {
    switch (STEPS[currentStep].id) {
      case "basic":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Plan Name</label>
                <input
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="e.g. Monthly Veg Lunch Plan"
                  type="text"
                  value={formData.planName}
                  onChange={(e) => handleInputChange("planName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Plan Description</label>
                <textarea
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none min-h-[120px]"
                  placeholder="Short description (home-style, healthy, etc.)"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Meal Type</label>
                  <div className="flex gap-2">
                    {["Lunch", "Dinner", "Both"].map((type) => (
                      <button
                        key={type}
                        onClick={() => handleInputChange("mealType", type)}
                        className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${formData.mealType === type ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"}`}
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
                    value={formData.cuisineType}
                    onChange={(e) => handleInputChange("cuisineType", e.target.value)}
                  >
                    <option>North Indian</option>
                    <option>South Indian</option>
                    <option>Jain</option>
                    <option>Mixed</option>
                    <option>Custom</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        );
      case "pricing":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Daily Price (₹)</label>
                <input
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="0.00"
                  type="number"
                  value={formData.dailyPrice}
                  onChange={(e) => handleInputChange("dailyPrice", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Weekly Price (₹)</label>
                <input
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="0.00"
                  type="number"
                  value={formData.weeklyPrice}
                  onChange={(e) => handleInputChange("weeklyPrice", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Monthly Price (₹)</label>
                <input
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="0.00"
                  type="number"
                  value={formData.monthlyPrice}
                  onChange={(e) => handleInputChange("monthlyPrice", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Min Duration</label>
                <select
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none appearance-none"
                  value={formData.minDuration}
                  onChange={(e) => handleInputChange("minDuration", e.target.value)}
                >
                  <option>7 days</option>
                  <option>15 days</option>
                  <option>30 days</option>
                </select>
              </div>
            </div>

            <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-on-surface">Trial Session Availability</h4>
                  <p className="text-sm text-on-surface-variant">Allow customers to order a single trial meal</p>
                </div>
                <button
                  onClick={() => handleInputChange("trialAvailable", !formData.trialAvailable)}
                  className={`w-14 h-8 rounded-full transition-all flex items-center p-1 ${formData.trialAvailable ? "bg-primary" : "bg-outline-variant/30"}`}
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-white shadow-sm transition-all ${formData.trialAvailable ? "translate-x-6" : "translate-x-0"}`}
                  ></div>
                </button>
              </div>

              {formData.trialAvailable && (
                <div className="space-y-2 animate-in zoom-in-95 duration-300">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Trial Price (₹)</label>
                  <input
                    className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                    placeholder="e.g. 99"
                    type="number"
                    value={formData.trialPrice}
                    onChange={(e) => handleInputChange("trialPrice", e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
        );
      case "menu":
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex gap-4 p-1 bg-surface-container-low rounded-2xl">
              <button
                onClick={() => handleInputChange("menuType", "Fixed")}
                className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${formData.menuType === "Fixed" ? "bg-white text-primary shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high"}`}
              >
                <span className="material-symbols-outlined text-xl">calendar_view_week</span>
                Weekly Menu
              </button>
              <button
                onClick={() => handleInputChange("menuType", "Dynamic")}
                className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${formData.menuType === "Dynamic" ? "bg-white text-primary shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high"}`}
              >
                <span className="material-symbols-outlined text-xl">auto_awesome</span>
                Dynamic Choice
              </button>
            </div>

            <div className="space-y-8">
              {/* Meal Components Section - More organized */}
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
                          onClick={() =>
                            handleInputChange("mealComponents", {
                              ...formData.mealComponents,
                              rotiCount: Math.max(0, formData.mealComponents.rotiCount - 1),
                            })
                          }
                          className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-primary/5 active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-sm">remove</span>
                        </button>
                        <span className="font-black text-lg w-6 text-center">{formData.mealComponents.rotiCount}</span>
                        <button
                          onClick={() =>
                            handleInputChange("mealComponents", { ...formData.mealComponents, rotiCount: formData.mealComponents.rotiCount + 1 })
                          }
                          className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-primary/5 active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["1 Sabzi", "2 Sabzi", "Dal", "Rice", "Salad", "Raita", "Sweet"].map((comp) => (
                        <button
                          key={comp}
                          onClick={() => {
                            const isSelected = formData.mealComponents.extras.includes(comp);
                            const newExtras = isSelected
                              ? formData.mealComponents.extras.filter((e) => e !== comp)
                              : [...formData.mealComponents.extras, comp];
                            handleInputChange("mealComponents", { ...formData.mealComponents, extras: newExtras });
                          }}
                          className={`px-4 py-2 rounded-full border text-xs font-bold transition-all ${formData.mealComponents.extras.includes(comp) ? "bg-primary text-white border-primary shadow-md" : "bg-white border-outline-variant/30 text-on-surface-variant hover:border-primary"}`}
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
                        placeholder="e.g. Pickle, Papad..."
                        value={formData.customMealComponent}
                        onChange={(e) => handleInputChange("customMealComponent", e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter" && formData.customMealComponent.trim()) {
                            handleInputChange("mealComponents", {
                              ...formData.mealComponents,
                              extras: [...formData.mealComponents.extras, formData.customMealComponent.trim()],
                            });
                            handleInputChange("customMealComponent", "");
                          }
                        }}
                      />
                      <button
                        onClick={() => {
                          if (formData.customMealComponent.trim()) {
                            handleInputChange("mealComponents", {
                              ...formData.mealComponents,
                              extras: [...formData.mealComponents.extras, formData.customMealComponent.trim()],
                            });
                            handleInputChange("customMealComponent", "");
                          }
                        }}
                        className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg active:scale-90 transition-all"
                      >
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                    <p className="text-[10px] text-on-surface-variant italic">These items will be listed as permanent parts of your thali.</p>
                  </div>
                </div>
              </div>

              {/* Weekly Schedule Section - Organized and visible */}
              {formData.menuType === "Fixed" && (
                <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
                  <h4 className="text-lg font-black flex items-center gap-2 mb-6">
                    <span className="material-symbols-outlined text-primary">event_note</span>
                    Weekly Schedule
                  </h4>
                  <div className="space-y-4">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <div key={day} className="flex items-center gap-4 group">
                        <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary border border-primary/10 flex items-center justify-center font-black text-sm transition-all group-hover:bg-primary group-hover:text-white group-hover:shadow-lg">
                          {day}
                        </div>
                        <input
                          className="flex-1 bg-surface-container-low border-2 border-transparent focus:border-primary focus:bg-white rounded-2xl px-6 py-4 text-sm font-semibold outline-none transition-all"
                          placeholder={`What's on the menu for ${day}?`}
                          value={formData.weeklyMenu[day]}
                          onChange={(e) => handleInputChange("weeklyMenu", { ...formData.weeklyMenu, [day]: e.target.value })}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.menuType === "Dynamic" && (
                <div className="p-8 bg-primary/5 border-2 border-dashed border-primary/20 rounded-[2rem] text-center">
                  <span className="material-symbols-outlined text-4xl text-primary mb-4">auto_awesome</span>
                  <p className="text-on-surface font-bold mb-2">Dynamic Selection Mode</p>
                  <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
                    Customers will see a "New Every Day" tag. You must update your daily menu in the "Daily Management" section of your dashboard.
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      case "attributes":
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-primary text-white p-8 rounded-[2.5rem] shadow-xl shadow-primary/20 flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                <span className="material-symbols-outlined text-3xl">verified</span>
              </div>
              <div>
                <h3 className="text-2xl font-black mb-1">Food Signature (USP)</h3>
                <p className="text-white/80 text-sm">Personalize your cooking style to attract the right customers.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              <div className="space-y-4">
                <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">local_fire_department</span> Spice Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["Mild", "Medium", "Spicy"].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleInputChange("spiceLevel", level)}
                      className={`py-4 rounded-2xl font-bold text-xs transition-all ${formData.spiceLevel === level ? "bg-primary text-white shadow-lg" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"}`}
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
                  {["Low", "Medium", "High"].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleInputChange("oilLevel", level)}
                      className={`py-4 rounded-2xl font-bold text-xs transition-all ${formData.oilLevel === level ? "bg-primary text-white shadow-lg" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"}`}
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
                {["Jain Food", "No Onion-Garlic", "High Protein", "Diet Food", "Pure Veg", "Gluten Free"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      const newTags = formData.specialTags.includes(tag)
                        ? formData.specialTags.filter((t) => t !== tag)
                        : [...formData.specialTags, tag];
                      handleInputChange("specialTags", newTags);
                    }}
                    className={`px-5 py-3 rounded-2xl border-2 font-bold transition-all ${formData.specialTags.includes(tag) ? "bg-secondary text-white border-secondary shadow-lg shadow-secondary/20" : "bg-white border-outline-variant/20 text-on-surface-variant hover:border-secondary/40"}`}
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
                    placeholder="e.g. Keto Friendly, Homemade Ghee..."
                    value={formData.customTag}
                    onChange={(e) => handleInputChange("customTag", e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && formData.customTag.trim()) {
                        handleInputChange("specialTags", [...formData.specialTags, formData.customTag.trim()]);
                        handleInputChange("customTag", "");
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      if (formData.customTag.trim()) {
                        handleInputChange("specialTags", [...formData.specialTags, formData.customTag.trim()]);
                        handleInputChange("customTag", "");
                      }
                    }}
                    className="px-6 rounded-2xl bg-secondary text-white font-bold text-sm shadow-md active:scale-95 transition-all"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case "availability":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant ml-1">Weekly Availability</label>
                  <div className="flex flex-col gap-3">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <button
                        key={day}
                        onClick={() => {
                          const newDays = formData.availableDays.includes(day)
                            ? formData.availableDays.filter((d) => d !== day)
                            : [...formData.availableDays, day];
                          handleInputChange("availableDays", newDays);
                        }}
                        className={`flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${formData.availableDays.includes(day) ? "bg-primary/5 border-primary shadow-sm" : "bg-surface-container-lowest border-outline-variant/20 grayscale opacity-60"}`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-[10px] ${formData.availableDays.includes(day) ? "bg-primary text-white" : "bg-outline-variant/30 text-on-surface-variant"}`}
                          >
                            {day.charAt(0)}
                          </div>
                          <span className="font-black text-on-surface">{day}day</span>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${formData.availableDays.includes(day) ? "bg-primary border-primary" : "border-outline-variant"}`}
                        >
                          {formData.availableDays.includes(day) && <span className="material-symbols-outlined text-white text-sm">check</span>}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant ml-1">Daily Capacity</label>
                  <div className="flex items-center gap-6 bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/10">
                    <div className="w-16 h-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-3xl">groups</span>
                    </div>
                    <div className="flex-1">
                      <input
                        className="w-full bg-transparent text-4xl font-black outline-none"
                        type="number"
                        value={formData.maxOrders}
                        onChange={(e) => handleInputChange("maxOrders", e.target.value)}
                      />
                      <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Max orders per day</span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] border border-outline-variant/20 space-y-6">
                  <h4 className="text-lg font-black">Plan Flexibility</h4>
                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl cursor-pointer hover:bg-surface-container-high transition-all">
                      <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-primary">skip_next</span>
                        <span className="text-sm font-black">Allow skipping meals</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={formData.allowSkip}
                        onChange={() => handleInputChange("allowSkip", !formData.allowSkip)}
                        className="w-6 h-6 rounded-lg accent-primary"
                      />
                    </label>
                    <label className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl cursor-pointer hover:bg-surface-container-high transition-all">
                      <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-primary">pause_circle</span>
                        <span className="text-sm font-black">Allow pausing sub</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={formData.allowPause}
                        onChange={() => handleInputChange("allowPause", !formData.allowPause)}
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
                    onClick={() => handleInputChange("isPaused", !formData.isPaused)}
                    className={`w-16 h-10 rounded-full transition-all flex items-center p-1.5 ${formData.isPaused ? "bg-red-500" : "bg-outline-variant/30"}`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full bg-white shadow-xl transition-all ${formData.isPaused ? "translate-x-6" : "translate-x-0"}`}
                    ></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case "media": {
        const uploadedImages = formData.images.filter((img) => img !== null);
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="text-center space-y-2 mb-10">
              <h3 className="text-2xl font-black">Kitchen Gallery</h3>
              <p className="text-sm text-on-surface-variant">Add up to 10 high-quality photos to build trust.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column: Stacked Previews of Uploaded Images */}
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-widest text-on-surface-variant ml-1">Uploaded Previews</h4>
                {uploadedImages.length === 0 ? (
                  <div className="p-8 border-2 border-dashed border-outline-variant/20 rounded-[2rem] text-center text-on-surface-variant/60 text-sm italic">
                    No photos uploaded yet.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                    {uploadedImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative flex items-center justify-between p-4 bg-white border-2 border-primary/10 rounded-2xl shadow-sm transition-all animate-in fade-in"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-xl flex items-center justify-center overflow-hidden bg-primary/5 border border-outline-variant/10">
                            <img src={img} className="w-full h-full object-cover" alt={`Food Preview ${idx + 1}`} />
                          </div>
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-0.5">PHOTO #{idx + 1}</span>
                            <span className="font-bold text-xs text-on-surface-variant">Image Uploaded</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveImage(idx)}
                          className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                        >
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Upload UI */}
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-widest text-on-surface-variant ml-1 font-medium">Upload Area</h4>
                {uploadedImages.length < 10 ? (
                  <div>
                    <label className="relative flex flex-col items-center justify-center p-10 bg-surface-container-low border-2 border-dashed border-outline-variant/30 hover:border-primary/40 rounded-[2rem] cursor-pointer transition-all min-h-[220px] text-center">
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 text-primary">
                        <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-1">
                        PHOTO #{uploadedImages.length + 1}
                      </span>
                      <span className="font-bold text-sm text-on-surface-variant">Click to Upload</span>
                      <span className="text-[10px] text-on-surface-variant/60 mt-1">JPG or PNG (max 5MB)</span>
                    </label>
                  </div>
                ) : (
                  <div className="p-8 bg-green-50 border border-green-200 rounded-[2rem] text-center">
                    <span className="material-symbols-outlined text-green-600 text-4xl mb-2">task_alt</span>
                    <p className="font-bold text-green-800">Maximum photos uploaded!</p>
                    <p className="text-xs text-green-700/80 mt-1">You have uploaded all 10 photos. Remove some if you want to replace them.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-8 bg-surface-container-lowest rounded-[2.5rem] border border-outline-variant/20 flex gap-6 mt-12">
              <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-yellow-600">lightbulb</span>
              </div>
              <div>
                <h4 className="font-black mb-2">Photo Checklist</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Ensure photos show the portion size accurately. Use white plates and natural light for the best results. Providers with 5+ photos
                  get 40% more trials.
                </p>
              </div>
            </div>
          </div>
        );
      }
      case "review":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-black text-on-surface mb-2">{formData.planName || "Untitled Plan"}</h2>
                  <p className="text-on-surface-variant">{formData.description || "No description provided."}</p>
                </div>
                <div className="bg-primary text-white px-4 py-2 rounded-2xl font-black shadow-lg">₹{formData.monthlyPrice || "0"} /mo</div>
              </div>

              <div className="h-px bg-outline-variant/20" />

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1 block">Meal Type</label>
                  <span className="font-bold">{formData.mealType}</span>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1 block">Cuisine</label>
                  <span className="font-bold">{formData.cuisineType}</span>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1 block">Min Duration</label>
                  <span className="font-bold">{formData.minDuration}</span>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1 block">Trial</label>
                  <span className="font-bold">{formData.trialAvailable ? `Yes (₹${formData.trialPrice})` : "No"}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">star</span>
                    Food Signature
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white rounded-full border text-xs font-bold">{formData.spiceLevel} Spice</span>
                    <span className="px-3 py-1 bg-white rounded-full border text-xs font-bold">{formData.oilLevel} Oil</span>
                    <span className="px-3 py-1 bg-white rounded-full border text-xs font-bold">{formData.tasteStyle} Taste</span>
                    {formData.specialTags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">lunch_dining</span>
                    Monthly Thali
                  </h4>
                  <p className="text-sm font-medium">
                    {formData.mealComponents.rotiCount} Roti, {formData.mealComponents.rotiCount > 0 ? "Daily Sabzi, " : ""}
                    {formData.mealComponents.extras.join(", ")}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-yellow-50 rounded-3xl border border-yellow-200">
              <span className="material-symbols-outlined text-yellow-600">info</span>
              <p className="text-sm text-yellow-800 font-medium">
                Please review all details carefully. Once published, you can edit pricing and menu, but some attributes might require verification.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <StepWizard
      steps={STEPS}
      currentStep={currentStep}
      onNext={currentStep === STEPS.length - 1 ? () => navigate(constants.route.menuManagement) : handleNext}
      onBack={handleBack}
      onCancel={() => navigate(-1)}
      helpfulTip='"High protein and low oil tags are currently trending among office workers in your area."'
    >
      {renderStepContent()}
    </StepWizard>
  );
};

export default memo(CreatePlan);
