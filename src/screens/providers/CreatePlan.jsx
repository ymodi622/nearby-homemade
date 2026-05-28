import React, { memo,  useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

function injectAssets() {
  if (!document.getElementById("manrope-font")) {
    const l = document.createElement("link");
    l.id = "manrope-font";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap";
    document.head.appendChild(l);
  }
  if (!document.getElementById("material-icons")) {
    const l = document.createElement("link");
    l.id = "material-icons";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap";
    document.head.appendChild(l);
  }
}

const STEPS = [
  { id: "basic", title: "Basic Info", icon: "description" },
  { id: "pricing", title: "Pricing", icon: "payments" },
  { id: "menu", title: "Menu", icon: "restaurant_menu" },
  { id: "attributes", title: "Attributes", icon: "star", isUSP: true },
  { id: "availability", title: "Availability", icon: "event_available" },
  { id: "media", title: "Media", icon: "photo_library" },
  { id: "review", title: "Review", icon: "task_alt" },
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
      Mon: "", Tue: "", Wed: "", Thu: "", Fri: "", Sat: "", Sun: ""
    },
    mealComponents: {
      rotiCount: 3,
      extras: ["Dal", "Rice", "1 Sabzi"] // Predefined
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
    images: Array(10).fill(null)
  });

  useEffect(() => {
    injectAssets();
    window.scrollTo(0, 0);
  }, [currentStep]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
                    {["Lunch", "Dinner", "Both"].map(type => (
                      <button 
                        key={type}
                        onClick={() => handleInputChange("mealType", type)}
                        className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${formData.mealType === type ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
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
                  className={`w-14 h-8 rounded-full transition-all flex items-center p-1 ${formData.trialAvailable ? 'bg-primary' : 'bg-outline-variant/30'}`}
                >
                  <div className={`w-6 h-6 rounded-full bg-white shadow-sm transition-all ${formData.trialAvailable ? 'translate-x-6' : 'translate-x-0'}`}></div>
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
                className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${formData.menuType === "Fixed" ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                <span className="material-symbols-outlined text-xl">calendar_view_week</span>
                Weekly Menu
              </button>
              <button 
                onClick={() => handleInputChange("menuType", "Dynamic")}
                className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${formData.menuType === "Dynamic" ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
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
                          onClick={() => handleInputChange("mealComponents", { ...formData.mealComponents, rotiCount: Math.max(0, formData.mealComponents.rotiCount - 1) })}
                          className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-primary/5 active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-sm">remove</span>
                        </button>
                        <span className="font-black text-lg w-6 text-center">{formData.mealComponents.rotiCount}</span>
                        <button 
                          onClick={() => handleInputChange("mealComponents", { ...formData.mealComponents, rotiCount: formData.mealComponents.rotiCount + 1 })}
                          className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-primary/5 active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {["1 Sabzi", "2 Sabzi", "Dal", "Rice", "Salad", "Raita", "Sweet"].map(comp => (
                        <button 
                          key={comp}
                          onClick={() => {
                            const isSelected = formData.mealComponents.extras.includes(comp);
                            const newExtras = isSelected 
                              ? formData.mealComponents.extras.filter(e => e !== comp)
                              : [...formData.mealComponents.extras, comp];
                            handleInputChange("mealComponents", { ...formData.mealComponents, extras: newExtras });
                          }}
                          className={`px-4 py-2 rounded-full border text-xs font-bold transition-all ${formData.mealComponents.extras.includes(comp) ? 'bg-primary text-white border-primary shadow-md' : 'bg-white border-outline-variant/30 text-on-surface-variant hover:border-primary'}`}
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
                          if (e.key === 'Enter' && formData.customMealComponent.trim()) {
                            handleInputChange("mealComponents", { ...formData.mealComponents, extras: [...formData.mealComponents.extras, formData.customMealComponent.trim()] });
                            handleInputChange("customMealComponent", "");
                          }
                        }}
                      />
                      <button 
                        onClick={() => {
                          if (formData.customMealComponent.trim()) {
                            handleInputChange("mealComponents", { ...formData.mealComponents, extras: [...formData.mealComponents.extras, formData.customMealComponent.trim()] });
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
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => (
                      <div key={day} className="flex items-center gap-4 group">
                        <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary border border-primary/10 flex items-center justify-center font-black text-sm transition-all group-hover:bg-primary group-hover:text-white group-hover:shadow-lg">{day}</div>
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
                  <p className="text-sm text-on-surface-variant max-w-sm mx-auto">Customers will see a "New Every Day" tag. You must update your daily menu in the "Daily Management" section of your dashboard.</p>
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
                  {["Mild", "Medium", "Spicy"].map(level => (
                    <button 
                      key={level}
                      onClick={() => handleInputChange("spiceLevel", level)}
                      className={`py-4 rounded-2xl font-bold text-xs transition-all ${formData.spiceLevel === level ? 'bg-primary text-white shadow-lg' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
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
                  {["Low", "Medium", "High"].map(level => (
                    <button 
                      key={level}
                      onClick={() => handleInputChange("oilLevel", level)}
                      className={`py-4 rounded-2xl font-bold text-xs transition-all ${formData.oilLevel === level ? 'bg-primary text-white shadow-lg' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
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
                {["Jain Food", "No Onion-Garlic", "High Protein", "Diet Food", "Pure Veg", "Gluten Free"].map(tag => (
                   <button 
                    key={tag}
                    onClick={() => {
                      const newTags = formData.specialTags.includes(tag) 
                        ? formData.specialTags.filter(t => t !== tag)
                        : [...formData.specialTags, tag];
                      handleInputChange("specialTags", newTags);
                    }}
                    className={`px-5 py-3 rounded-2xl border-2 font-bold transition-all ${formData.specialTags.includes(tag) ? 'bg-secondary text-white border-secondary shadow-lg shadow-secondary/20' : 'bg-white border-outline-variant/20 text-on-surface-variant hover:border-secondary/40'}`}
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
                      if (e.key === 'Enter' && formData.customTag.trim()) {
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
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => (
                        <button 
                          key={day}
                          onClick={() => {
                            const newDays = formData.availableDays.includes(day)
                              ? formData.availableDays.filter(d => d !== day)
                              : [...formData.availableDays, day];
                            handleInputChange("availableDays", newDays);
                          }}
                          className={`flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${formData.availableDays.includes(day) ? 'bg-primary/5 border-primary shadow-sm' : 'bg-surface-container-lowest border-outline-variant/20 grayscale opacity-60'}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-[10px] ${formData.availableDays.includes(day) ? 'bg-primary text-white' : 'bg-outline-variant/30 text-on-surface-variant'}`}>{day.charAt(0)}</div>
                            <span className="font-black text-on-surface">{day}day</span>
                          </div>
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${formData.availableDays.includes(day) ? 'bg-primary border-primary' : 'border-outline-variant'}`}>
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
                          <input type="checkbox" checked={formData.allowSkip} onChange={() => handleInputChange("allowSkip", !formData.allowSkip)} className="w-6 h-6 rounded-lg accent-primary" />
                        </label>
                        <label className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl cursor-pointer hover:bg-surface-container-high transition-all">
                          <div className="flex items-center gap-4">
                             <span className="material-symbols-outlined text-primary">pause_circle</span>
                             <span className="text-sm font-black">Allow pausing sub</span>
                          </div>
                          <input type="checkbox" checked={formData.allowPause} onChange={() => handleInputChange("allowPause", !formData.allowPause)} className="w-6 h-6 rounded-lg accent-primary" />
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
                        className={`w-16 h-10 rounded-full transition-all flex items-center p-1.5 ${formData.isPaused ? 'bg-red-500' : 'bg-outline-variant/30'}`}
                      >
                        <div className={`w-7 h-7 rounded-full bg-white shadow-xl transition-all ${formData.isPaused ? 'translate-x-6' : 'translate-x-0'}`}></div>
                      </button>
                   </div>
                </div>
             </div>
          </div>
        );
      case "media":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="text-center space-y-2 mb-10">
              <h3 className="text-2xl font-black">Kitchen Gallery</h3>
              <p className="text-sm text-on-surface-variant">Add up to 10 high-quality photos to build trust.</p>
            </div>

            <div className="space-y-4">
              {/* Stacked photo display */}
              <div className="flex flex-col gap-4">
                {formData.images.map((img, idx) => (
                  <div key={idx} className={`relative flex items-center justify-between p-6 rounded-[2rem] border-2 transition-all ${img ? 'bg-white border-primary/20 shadow-md' : 'bg-surface-container-low border-dashed border-outline-variant/30 hover:border-primary/40 cursor-pointer'}`}>
                    <div className="flex items-center gap-6">
                      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center overflow-hidden ${img ? 'bg-primary/5' : 'bg-white shadow-inner'}`}>
                         {img ? (
                            <img src={img} className="w-full h-full object-cover" alt={`Food ${idx + 1}`} />
                         ) : (
                            <span className="material-symbols-outlined text-outline-variant text-3xl">add_a_photo</span>
                         )}
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-1">PHOTO #{idx + 1}</span>
                        <span className="font-bold text-sm text-on-surface-variant">{img ? 'Image Uploaded' : 'Empty Slot'}</span>
                      </div>
                    </div>
                    {img ? (
                       <button className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                          <span className="material-symbols-outlined">delete</span>
                       </button>
                    ) : (
                       <div className="flex flex-col items-end">
                         <span className="text-[10px] font-black uppercase text-primary/60">Click to Upload</span>
                         <span className="text-[8px] text-on-surface-variant/60">JPG or PNG (max 5MB)</span>
                       </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-surface-container-lowest rounded-[2.5rem] border border-outline-variant/20 flex gap-6 mt-12">
               <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-yellow-600">lightbulb</span>
               </div>
               <div>
                  <h4 className="font-black mb-2">Photo Checklist</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">Ensure photos show the portion size accurately. Use white plates and natural light for the best results. Providers with 5+ photos get 40% more trials.</p>
               </div>
            </div>
          </div>
        );
      case "review":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-black text-on-surface mb-2">{formData.planName || "Untitled Plan"}</h2>
                  <p className="text-on-surface-variant">{formData.description || "No description provided."}</p>
                </div>
                <div className="bg-primary text-white px-4 py-2 rounded-2xl font-black shadow-lg">
                  ₹{formData.monthlyPrice || "0"} /mo
                </div>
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
                       {formData.specialTags.map(tag => (
                         <span key={tag} className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold">{tag}</span>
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
               <p className="text-sm text-yellow-800 font-medium">Please review all details carefully. Once published, you can edit pricing and menu, but some attributes might require verification.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="light bg-surface text-on-surface min-h-screen font-manrope">
      <Header 
        variant="onboarding"
        actions={[
          { label: "Cancel", onClick: () => navigate(-1), variant: "text" }
        ]}
      />

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Step-by-Step Navigation */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {STEPS.map((step, idx) => (
              <div 
                key={step.id} 
                className={`flex flex-col items-center gap-2 transition-all duration-500 ${idx === currentStep ? 'scale-110' : idx < currentStep ? 'opacity-100' : 'opacity-30'}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${idx === currentStep ? 'bg-primary text-white shadow-lg' : idx < currentStep ? 'bg-primary/20 text-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined">{idx < currentStep ? 'check' : step.icon}</span>
                </div>
                <span className={`text-[10px] font-black uppercase tracking-tighter hidden md:block ${idx === currentStep ? 'text-primary' : 'text-on-surface-variant'}`}>{step.title}</span>
              </div>
            ))}
          </div>
          <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-700 ease-out"
              style={{ width: `${stepPercentage}%` }}
            />
          </div>
        </div>

        {/* Editorial Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">
            {STEPS[currentStep].title}
          </h1>
          <p className="text-on-surface-variant">
            {currentStep === 0 && "Let's start with the basics of your tiffin plan."}
            {currentStep === 1 && "Decide how you want to charge your subscribers."}
            {currentStep === 2 && "Configure the contents of your daily meals."}
            {currentStep === 3 && "Tell us about the ingredients and cooking style."}
            {currentStep === 4 && "Set your production limits and flexibility."}
            {currentStep === 5 && "Visuals help in building trust with customers."}
            {currentStep === 6 && "Almost done! Double-check everything."}
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-surface-container-high/50 border border-outline-variant/10">
          {renderStepContent()}

          {/* Form Actions */}
          <div className="mt-12 flex items-center justify-between gap-6">
            <button 
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
            >
              <span className="material-symbols-outlined">west</span> Back
            </button>
            <button 
              onClick={currentStep === STEPS.length - 1 ? () => navigate(constants.route.menuManagement) : handleNext}
              className="flex-1 md:flex-none px-12 py-5 bg-on-surface text-surface rounded-2xl font-black text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              {currentStep === STEPS.length - 1 ? 'Publish Plan' : 'Continue'}
              <span className="material-symbols-outlined">{currentStep === STEPS.length - 1 ? 'rocket' : 'east'}</span>
            </button>
          </div>
        </div>

        {/* Helpful Tip */}
        <div className="mt-12 text-center p-8">
           <p className="text-sm text-on-surface-variant font-medium max-w-lg mx-auto italic">
            "High protein and low oil tags are currently trending among office workers in your area."
           </p>
        </div>
      </main>

      <Footer variant="onboarding" className="mt-12" />
    </div>
  );
}

export default memo(CreatePlan);
