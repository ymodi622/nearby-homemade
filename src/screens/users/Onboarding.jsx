import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import StepWizard from "../../components/common/StepWizard";
import constants from "../../helpers/constants";

const STEPS = [
  { id: "personal", title: "Personal Details", icon: "person", description: "Who are you and where are you located?" },
  { id: "diet", title: "Dietary Preferences", icon: "nutrition", description: "Tell us what you like to eat." },
  { id: "prefs", title: "Meal Style", icon: "local_fire_department", description: "Customize your meal experience." },
  { id: "requirements", title: "Requirements", icon: "payments", description: "Set your budget and meal needs." },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    user_type: "",
    city: "",
    area: "",
    diet_type: [],
    preferred_cuisines: [],
    spice_level: "Mild",
    oil_level: "Medium",
    food_style: "Home-Style",
    meal_type: [],
    budget: "",
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(currentStep + 1);
    else navigate(constants.route.discovery);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const renderStepContent = () => {
    switch (STEPS[currentStep].id) {
      case "personal":
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">person</span>
                Who are you?
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "student", label: "Student", icon: "school" },
                  { value: "working_professional", label: "Working Professional", icon: "work" },
                  { value: "pg_resident", label: "PG Resident", icon: "apartment" },
                  { value: "other", label: "Other", icon: "person" },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => handleInputChange("user_type", opt.value)}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 font-bold text-sm transition-all ${
                      formData.user_type === opt.value
                        ? "bg-primary/5 border-primary text-primary shadow-sm"
                        : "bg-surface-container-lowest border-outline-variant/20 text-on-surface-variant hover:border-primary/30"
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-[2rem] border border-outline-variant/20 shadow-sm space-y-4">
              <h4 className="text-sm font-black flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">location_on</span>
                Delivery Location
              </h4>
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">City</label>
                <input
                  className="w-full bg-surface-container-low border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="e.g. Ahmedabad, Surat…"
                  type="text"
                  value={formData.city}
                  onChange={e => handleInputChange("city", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Area / Pincode</label>
                <div className="relative">
                  <input
                    className="w-full bg-surface-container-low border-outline-variant/20 border-2 rounded-2xl p-4 pl-12 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                    placeholder="e.g. Navrangpura, 380009"
                    type="text"
                    value={formData.area}
                    onChange={e => handleInputChange("area", e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">my_location</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "diet":
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
              <h4 className="text-lg font-black flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary">nutrition</span>
                Dietary Preference
              </h4>
              <div className="flex flex-wrap gap-3">
                {["Pure Veg", "Non Veg", "Eggetarian", "Jain", "Vegan"].map(opt => {
                  const val = opt.toLowerCase().replace(/ /g, "_");
                  const selected = formData.diet_type.includes(val);
                  return (
                    <button
                      key={opt}
                      onClick={() => {
                        const newArr = selected
                          ? formData.diet_type.filter(v => v !== val)
                          : [...formData.diet_type, val];
                        handleInputChange("diet_type", newArr);
                      }}
                      className={`px-5 py-3 rounded-2xl border-2 font-bold transition-all ${
                        selected
                          ? "bg-primary text-white border-primary shadow-md"
                          : "bg-white border-outline-variant/20 text-on-surface-variant hover:border-primary/40"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
              <h4 className="text-lg font-black flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary">restaurant_menu</span>
                Cuisine Preference
              </h4>
              <div className="flex flex-wrap gap-3">
                {["Gujarati", "Punjabi", "South Indian", "Maharashtrian", "Rajasthani", "Bengali"].map(opt => {
                  const selected = formData.preferred_cuisines.includes(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => {
                        const newArr = selected
                          ? formData.preferred_cuisines.filter(v => v !== opt)
                          : [...formData.preferred_cuisines, opt];
                        handleInputChange("preferred_cuisines", newArr);
                      }}
                      className={`px-5 py-3 rounded-2xl border-2 font-bold transition-all ${
                        selected
                          ? "bg-secondary text-white border-secondary shadow-md shadow-secondary/20"
                          : "bg-white border-outline-variant/20 text-on-surface-variant hover:border-secondary/40"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case "prefs":
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              <div className="space-y-4">
                <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">local_fire_department</span>
                  Spice Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["Mild", "Medium", "Spicy"].map(level => (
                    <button
                      key={level}
                      onClick={() => handleInputChange("spice_level", level)}
                      className={`py-4 rounded-2xl font-bold text-xs transition-all ${
                        formData.spice_level === level
                          ? "bg-primary text-white shadow-lg"
                          : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">opacity</span>
                  Oil Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["Low", "Medium", "High"].map(level => (
                    <button
                      key={level}
                      onClick={() => handleInputChange("oil_level", level)}
                      className={`py-4 rounded-2xl font-bold text-xs transition-all ${
                        formData.oil_level === level
                          ? "bg-primary text-white shadow-lg"
                          : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">home</span>
                Food Style
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "Home-Style", icon: "cottage" },
                  { value: "Simple", icon: "rice_bowl" },
                  { value: "Balanced", icon: "balance" },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => handleInputChange("food_style", opt.value)}
                    className={`flex flex-col items-center gap-2 py-5 rounded-2xl font-bold text-sm transition-all border-2 ${
                      formData.food_style === opt.value
                        ? "bg-primary/5 border-primary text-primary shadow-sm"
                        : "bg-surface-container-lowest border-outline-variant/20 text-on-surface-variant hover:border-primary/30"
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{opt.icon}</span>
                    {opt.value}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case "requirements":
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4">
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">payments</span>
                Monthly Budget (₹)
              </label>
              <div className="flex items-center gap-6 bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/10">
                <div className="w-16 h-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">currency_rupee</span>
                </div>
                <div className="flex-1">
                  <input
                    className="w-full bg-transparent text-4xl font-black outline-none"
                    type="number"
                    min="500"
                    max="10000"
                    placeholder="2000"
                    value={formData.budget}
                    onChange={e => handleInputChange("budget", e.target.value)}
                  />
                  <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">per month</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
              <h4 className="text-lg font-black flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary">lunch_dining</span>
                Meal Type
              </h4>
              <div className="space-y-3">
                {[
                  { value: "lunch", label: "Lunch", icon: "wb_sunny", time: "12:00 – 2:00 PM" },
                  { value: "dinner", label: "Dinner", icon: "bedtime", time: "7:00 – 9:00 PM" },
                  { value: "both", label: "Both", icon: "restaurant", time: "Lunch + Dinner" },
                ].map(opt => {
                  const selected = formData.meal_type.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      onClick={() => {
                        const newArr = selected
                          ? formData.meal_type.filter(v => v !== opt.value)
                          : [...formData.meal_type, opt.value];
                        handleInputChange("meal_type", newArr);
                      }}
                      className={`w-full flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${
                        selected
                          ? "bg-primary/5 border-primary shadow-sm"
                          : "bg-surface-container-lowest border-outline-variant/20 hover:border-primary/30"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selected ? "bg-primary text-white" : "bg-outline-variant/20 text-on-surface-variant"}`}>
                          <span className="material-symbols-outlined text-lg">{opt.icon}</span>
                        </div>
                        <div className="text-left">
                          <span className="font-black text-on-surface block">{opt.label}</span>
                          <span className="text-xs text-on-surface-variant">{opt.time}</span>
                        </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selected ? "bg-primary border-primary" : "border-outline-variant"}`}>
                        {selected && <span className="material-symbols-outlined text-white text-sm">check</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 space-y-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl text-primary">task_alt</span>
              </div>
              <h3 className="text-2xl font-black text-on-surface">You&apos;re all set!</h3>
              <p className="text-on-surface-variant max-w-sm mx-auto">
                We&apos;ll use your preferences to match you with the best tiffin providers near you.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const isLastStep = currentStep === STEPS.length - 1;

  return (
    <StepWizard
      steps={STEPS}
      currentStep={currentStep}
      onNext={handleNext}
      onBack={handleBack}
      onCancel={() => navigate(-1)}
      nextButtonText={isLastStep ? "Find My Tiffin" : "Continue"}
      nextButtonIcon={isLastStep ? "search" : "east"}
      helpfulTip='"Providers with 4.5+ ratings and matching your cuisine preference are shown first in recommendations."'
    >
      {renderStepContent()}
    </StepWizard>
  );
};

export default memo(Onboarding);
