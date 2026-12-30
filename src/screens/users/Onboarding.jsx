import { memo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import StepWizard from "../../components/common/StepWizard";
import constants from "../../helpers/constants";
import { apiClient, queryClient, queryKeys, useApiMutation, useApiQuery } from "../../helpers/queries";

const STEPS = [
  { id: "personal", title: "Personal Details", icon: "person", description: "Who are you and where are you located?" },
  { id: "diet", title: "Dietary Preferences", icon: "nutrition", description: "Tell us what you like to eat." },
  { id: "prefs", title: "Meal Style", icon: "local_fire_department", description: "Customize your meal experience." },
  { id: "requirements", title: "Requirements", icon: "payments", description: "Set your budget and meal needs." },
];

const CITY_COORDS = {
  Ahmedabad: { lat: 23.0365, lng: 72.5611, pincode: "380009" },
  Bangalore: { lat: 12.9063, lng: 77.5857, pincode: "560078" },
  Pune: { lat: 18.5204, lng: 73.8567, pincode: "411004" },
  Mumbai: { lat: 19.076, lng: 72.8777, pincode: "400050" },
  Surat: { lat: 21.1702, lng: 72.8311, pincode: "395007" },
};

const SPICE_TO_NUM = { Mild: 1, Medium: 2, Spicy: 3 };
const NUM_TO_SPICE = { 1: "Mild", 2: "Medium", 3: "Spicy", 4: "Spicy" };
const OIL_TO_NUM = { Low: 1, Medium: 2, High: 3 };
const NUM_TO_OIL = { 1: "Low", 2: "Medium", 3: "High" };

const Onboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [geoStatus, setGeoStatus] = useState("");
  const [formData, setFormData] = useState({
    user_type: "working_professional",
    city: "Ahmedabad",
    area: "",
    pincode: "380009",
    latitude: 23.0365,
    longitude: 72.5611,
    diet_type: ["pure_veg"],
    preferred_cuisines: ["Gujarati", "North Indian"],
    spice_level: "Mild",
    oil_level: "Low",
    food_style: "Home-Style",
    meal_type: ["lunch"],
    budget: "3500",
  });

  const { data: prefData } = useApiQuery(queryKeys.userPreferences, "/users/me/preferences");

  useEffect(() => {
    const pref = prefData?.preferences;
    if (pref?.isConfigured) {
      setFormData((prev) => ({
        ...prev,
        user_type: pref.userType || prev.user_type,
        diet_type: pref.dietTypes?.length ? pref.dietTypes : prev.diet_type,
        preferred_cuisines: pref.cuisines?.length ? pref.cuisines : prev.preferred_cuisines,
        spice_level: NUM_TO_SPICE[pref.spiceLevel] || prev.spice_level,
        oil_level: NUM_TO_OIL[pref.oilLevel] || prev.oil_level,
        food_style: pref.foodStyle || prev.food_style,
        meal_type: pref.mealSlots?.length ? pref.mealSlots : prev.meal_type,
        budget: pref.monthlyBudgetPaise ? String(Math.round(pref.monthlyBudgetPaise / 100)) : prev.budget,
      }));
    }
  }, [prefData]);

  const savePrefsMutation = useApiMutation("/users/me/preferences", { method: "PUT" });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCitySelect = (city) => {
    const preset = CITY_COORDS[city];
    setFormData((prev) => ({
      ...prev,
      city,
      ...(preset ? { latitude: preset.lat, longitude: preset.lng, pincode: prev.pincode || preset.pincode } : {}),
    }));
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus("Geolocation is not supported in this browser.");
      return;
    }
    setGeoStatus("Detecting location...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setFormData((prev) => ({
          ...prev,
          latitude: Number(pos.coords.latitude.toFixed(6)),
          longitude: Number(pos.coords.longitude.toFixed(6)),
        }));
        setGeoStatus("GPS coordinates captured.");
      },
      () => setGeoStatus("Unable to read GPS. You can select your city & pincode manually.")
    );
  };

  const handleNext = async () => {
    setErrorMsg("");
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      return;
    }

    try {
      const budgetInr = Number(formData.budget);
      await savePrefsMutation.mutateAsync({
        userType: formData.user_type || undefined,
        dietTypes: formData.diet_type,
        cuisines: formData.preferred_cuisines,
        spiceLevel: SPICE_TO_NUM[formData.spice_level] ?? 2,
        oilLevel: OIL_TO_NUM[formData.oil_level] ?? 1,
        foodStyle: formData.food_style,
        mealSlots: formData.meal_type.length ? formData.meal_type : ["lunch"],
        monthlyBudgetPaise: !Number.isNaN(budgetInr) && budgetInr > 0 ? Math.round(budgetInr * 100) : null,
      });

      if (formData.area.trim() && /^\d{6}$/.test(formData.pincode.trim())) {
        await apiClient.post("/users/me/addresses", {
          label: "Home",
          addressLine: `${formData.area.trim()}, ${formData.city.trim() || "India"}`,
          pincode: formData.pincode.trim(),
          latitude: formData.latitude,
          longitude: formData.longitude,
          isDefault: true,
        });
      }

      queryClient.invalidateQueries({ queryKey: queryKeys.userPreferences });
      queryClient.invalidateQueries({ queryKey: queryKeys.userAddresses });
      navigate(constants.route.discovery);
    } catch (err) {
      setErrorMsg(err?.message || "Failed to save your preferences. Please try again.");
    }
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
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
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
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                  Delivery Location
                </h4>
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  className="text-xs font-bold text-primary flex items-center gap-1 hover:underline"
                >
                  <span className="material-symbols-outlined text-sm">my_location</span>
                  Use GPS
                </button>
              </div>
              {geoStatus && <p className="text-xs font-semibold text-secondary">{geoStatus}</p>}
              <div className="flex flex-wrap gap-2">
                {Object.keys(CITY_COORDS).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => handleCitySelect(city)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                      formData.city === city
                        ? "bg-primary text-white border-primary"
                        : "bg-surface-container-low border-outline-variant/20 text-on-surface-variant"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                    Area / Locality
                  </label>
                  <input
                    className="w-full bg-surface-container-low border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
                    placeholder="e.g. Navrangpura, JP Nagar"
                    type="text"
                    value={formData.area}
                    onChange={(e) => handleInputChange("area", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                    6-Digit Pincode
                  </label>
                  <input
                    className="w-full bg-surface-container-low border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
                    placeholder="e.g. 380009"
                    maxLength={6}
                    type="text"
                    value={formData.pincode}
                    onChange={(e) => handleInputChange("pincode", e.target.value.replace(/\D/g, ""))}
                  />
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
                {["Pure Veg", "Jain", "Eggetarian", "Non Veg", "Vegan"].map((opt) => {
                  const val = opt.toLowerCase().replace(/ /g, "_");
                  const selected = formData.diet_type.includes(val);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        const newArr = selected
                          ? formData.diet_type.filter((v) => v !== val)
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
                {["North Indian", "Gujarati", "Punjabi", "South Indian", "Maharashtrian", "Rajasthani", "Bengali"].map(
                  (opt) => {
                    const selected = formData.preferred_cuisines.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          const newArr = selected
                            ? formData.preferred_cuisines.filter((v) => v !== opt)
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
                  }
                )}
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
                  {["Mild", "Medium", "Spicy"].map((level) => (
                    <button
                      key={level}
                      type="button"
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
                  {["Low", "Medium", "High"].map((level) => (
                    <button
                      key={level}
                      type="button"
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
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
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
                    max="25000"
                    placeholder="3500"
                    value={formData.budget}
                    onChange={(e) => handleInputChange("budget", e.target.value)}
                  />
                  <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">
                    per month (~₹{Math.round((Number(formData.budget) || 0) / 30)}/meal)
                  </span>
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
                ].map((opt) => {
                  const selected = formData.meal_type.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        const newArr = selected
                          ? formData.meal_type.filter((v) => v !== opt.value)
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
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            selected ? "bg-primary text-white" : "bg-outline-variant/20 text-on-surface-variant"
                          }`}
                        >
                          <span className="material-symbols-outlined text-lg">{opt.icon}</span>
                        </div>
                        <div className="text-left">
                          <span className="font-black text-on-surface block">{opt.label}</span>
                          <span className="text-xs text-on-surface-variant">{opt.time}</span>
                        </div>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          selected ? "bg-primary border-primary" : "border-outline-variant"
                        }`}
                      >
                        {selected && <span className="material-symbols-outlined text-white text-sm">check</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {errorMsg && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 space-y-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl text-primary">task_alt</span>
              </div>
              <h3 className="text-2xl font-black text-on-surface">You&apos;re all set!</h3>
              <p className="text-on-surface-variant max-w-sm mx-auto">
                We&apos;ll rank nearby FSSAI-verified homemakers by your exact diet, oil, spice, cuisine, and budget match.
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
      nextButtonText={savePrefsMutation.isPending ? "Saving..." : isLastStep ? "Find My Tiffin" : "Continue"}
      nextButtonIcon={isLastStep ? "search" : "east"}
      helpfulTip='"Your taste profile powers our 100-point Match Score so low-oil, Jain, and regional home kitchens appear first."'
    >
      {renderStepContent()}
    </StepWizard>
  );
};

export default memo(Onboarding);
