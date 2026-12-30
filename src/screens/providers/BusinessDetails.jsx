import { memo, useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

import StepWizard from "../../components/common/StepWizard";
import constants from "../../helpers/constants";
import { apiClient, queryClient, queryKeys, useApiQuery } from "../../helpers/queries";

const STEPS = [
  { id: "registration", title: "Registration", icon: "1" },
  { id: "business", title: "Business Details", icon: "2" },
  { id: "verification", title: "Verification", icon: "3" },
];

const CUISINE_OPTIONS = ["Gujarati", "North Indian", "South Indian", "Maharashtrian", "Jain / Satvik", "High-Protein / Diet"];

const businessDetailsSchema = z.object({
  kitchenName: z.string().trim().min(3, "Kitchen name must be at least 3 characters").max(120),
  kitchenType: z.enum(["homemaker", "tiffin_vendor"]),
  contactPhone: z.string().trim().min(10, "Enter a valid Indian phone number").max(20),
  addressLine: z.string().trim().min(5, "Enter your complete kitchen address").max(300),
  city: z.string().trim().min(2, "Enter your city").max(80),
  pincode: z.string().trim().regex(/^\d{6}$/, "Pincode must be 6 digits"),
  cuisines: z.array(z.string()).min(1, "Select at least one cuisine specialization"),
  serviceRadiusMeters: z.coerce.number().int().min(500).max(15000),
  lunchCapacity: z.coerce.number().int().min(5).max(500),
  dinnerCapacity: z.coerce.number().int().min(5).max(500),
  lunchCutoffIst: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, "Use HH:MM format"),
  dinnerCutoffIst: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, "Use HH:MM format"),
  fssaiNumber: z
    .string()
    .trim()
    .refine((val) => val === "" || /^\d{14}$/.test(val), "FSSAI registration number must be exactly 14 digits"),
  fssaiExpiryDate: z.string().trim(),
  bankAccountName: z.string().trim().max(120).optional().default(""),
  bankAccountLast4: z
    .string()
    .trim()
    .refine((val) => val === "" || /^\d{4}$/.test(val), "Enter last 4 digits of bank account")
    .optional()
    .default(""),
  bankIfsc: z
    .string()
    .trim()
    .refine((val) => val === "" || /^[A-Z]{4}0[A-Z0-9]{6}$/i.test(val), "Enter a valid 11-character IFSC code")
    .optional()
    .default(""),
});

const BusinessDetails = () => {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const { data: providerData } = useApiQuery(queryKeys.providerMe, "/provider/me");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(businessDetailsSchema),
    defaultValues: {
      kitchenName: "",
      kitchenType: "homemaker",
      contactPhone: "",
      addressLine: "",
      city: "",
      pincode: "",
      cuisines: ["North Indian"],
      serviceRadiusMeters: 3000,
      lunchCapacity: 30,
      dinnerCapacity: 25,
      lunchCutoffIst: "09:00",
      dinnerCutoffIst: "16:00",
      fssaiNumber: "",
      fssaiExpiryDate: "",
      bankAccountName: "",
      bankAccountLast4: "",
      bankIfsc: "",
    },
  });

  useEffect(() => {
    const p = providerData?.provider;
    if (!p) return;
    reset({
      kitchenName: p.kitchenName || "",
      kitchenType: p.kitchenType || "homemaker",
      contactPhone: p.contactPhone || "",
      addressLine: p.addressLine || "",
      city: p.city || "",
      pincode: p.pincode || "",
      cuisines: p.cuisines?.length ? p.cuisines : ["North Indian"],
      serviceRadiusMeters: p.serviceRadiusMeters || 3000,
      lunchCapacity: p.lunchCapacity || 30,
      dinnerCapacity: p.dinnerCapacity || 25,
      lunchCutoffIst: (p.lunchCutoffIst || "09:00:00").slice(0, 5),
      dinnerCutoffIst: (p.dinnerCutoffIst || "16:00:00").slice(0, 5),
      fssaiNumber: p.fssaiNumber || "",
      fssaiExpiryDate: p.fssaiExpiryDate || "",
      bankAccountName: p.bankAccountName || "",
      bankAccountLast4: p.bankAccountLast4 || "",
      bankIfsc: p.bankIfsc || "",
    });
  }, [providerData, reset]);

  const selectedCuisines = watch("cuisines") || [];

  const toggleCuisine = (cuisine) => {
    const next = selectedCuisines.includes(cuisine)
      ? selectedCuisines.filter((item) => item !== cuisine)
      : [...selectedCuisines, cuisine];
    setValue("cuisines", next, { shouldValidate: true });
  };

  const onSave = handleSubmit(async (values) => {
    setSubmitError("");
    setIsSaving(true);
    try {
      const payload = {
        ...values,
        fssaiNumber: values.fssaiNumber || undefined,
        fssaiExpiryDate: values.fssaiExpiryDate || undefined,
        bankAccountName: values.bankAccountName || undefined,
        bankAccountLast4: values.bankAccountLast4 || undefined,
        bankIfsc: values.bankIfsc ? values.bankIfsc.toUpperCase() : undefined,
      };
      await apiClient.put("/provider/profile", payload);
      await queryClient.invalidateQueries({ queryKey: queryKeys.providerMe });
      navigate(constants.route.verification);
    } catch (err) {
      setSubmitError(err?.message || "Unable to save kitchen business details.");
    } finally {
      setIsSaving(false);
    }
  });

  const editorialHeader = (
    <div className="mb-10">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
        Tell us about your <br />
        <span className="text-primary italic">home kitchen.</span>
      </h1>
      <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
        Share your kitchen address, daily tiffin capacity, cutoff timings, and FSSAI details to start onboarding.
      </p>
    </div>
  );

  return (
    <StepWizard
      steps={STEPS}
      currentStep={1}
      editorialHeader={editorialHeader}
      onNext={onSave}
      onBack={() => navigate(constants.route.providerOnboarding)}
      nextButtonText={isSaving ? "Saving..." : "Save and Continue"}
      nextButtonIcon="arrow_forward"
      rightAddon={<span className="text-on-surface-variant text-sm font-medium">Step 2 of 3</span>}
      maxContentWidth="max-w-5xl"
    >
      <div className="space-y-8">
        {submitError && (
          <div className="p-4 rounded-2xl bg-error/10 border border-error/20 text-error font-semibold text-sm">
            {submitError}
          </div>
        )}

        <section className="bg-surface-container-low rounded-3xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">storefront</span>
            Kitchen Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Kitchen Name</label>
              <input
                {...register("kitchenName")}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
                placeholder="e.g. Annapurna Ghar-ka-Khana"
                type="text"
              />
              {errors.kitchenName && <p className="text-xs text-error font-semibold ml-1">{errors.kitchenName.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Kitchen Type</label>
              <select
                {...register("kitchenType")}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
              >
                <option value="homemaker">Homemaker (Home Kitchen)</option>
                <option value="tiffin_vendor">Regional Tiffin Kitchen</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Contact Number</label>
              <input
                {...register("contactPhone")}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
                placeholder="+91 98765 43210"
                type="tel"
              />
              {errors.contactPhone && <p className="text-xs text-error font-semibold ml-1">{errors.contactPhone.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Delivery Radius (meters)</label>
              <input
                {...register("serviceRadiusMeters")}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
                type="number"
                min={500}
                max={15000}
                step={500}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Kitchen Street Address</label>
              <input
                {...register("addressLine")}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
                placeholder="Flat/House No., Society, Area, Landmark"
                type="text"
              />
              {errors.addressLine && <p className="text-xs text-error font-semibold ml-1">{errors.addressLine.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">City</label>
              <input
                {...register("city")}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
                placeholder="e.g. Ahmedabad, Pune, Bengaluru"
                type="text"
              />
              {errors.city && <p className="text-xs text-error font-semibold ml-1">{errors.city.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">6-Digit Pincode</label>
              <input
                {...register("pincode")}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:ring-primary focus:border-primary transition-all outline-none"
                placeholder="380009"
                maxLength={6}
                type="text"
              />
              {errors.pincode && <p className="text-xs text-error font-semibold ml-1">{errors.pincode.message}</p>}
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low rounded-3xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">restaurant_menu</span>
            Cuisine Specialization
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {CUISINE_OPTIONS.map((cuisine) => {
              const checked = selectedCuisines.includes(cuisine);
              return (
                <button
                  key={cuisine}
                  type="button"
                  onClick={() => toggleCuisine(cuisine)}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 text-left transition-all ${
                    checked
                      ? "bg-primary/10 border-primary text-primary font-bold"
                      : "bg-surface-container-lowest border-transparent text-on-surface hover:border-primary/30"
                  }`}
                >
                  <span className="text-sm">{cuisine}</span>
                  <span className="material-symbols-outlined text-lg">{checked ? "check_circle" : "radio_button_unchecked"}</span>
                </button>
              );
            })}
          </div>
          {errors.cuisines && <p className="text-xs text-error font-semibold mt-2">{errors.cuisines.message}</p>}
        </section>

        <section className="bg-surface-container-low rounded-3xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">schedule</span>
            Daily Capacity & Cutoff Timings (IST)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Max Lunch Tiffins</label>
              <input
                {...register("lunchCapacity")}
                type="number"
                min={5}
                max={500}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Lunch Cutoff (IST)</label>
              <input
                {...register("lunchCutoffIst")}
                type="time"
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Max Dinner Tiffins</label>
              <input
                {...register("dinnerCapacity")}
                type="number"
                min={5}
                max={500}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base outline-none focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Dinner Cutoff (IST)</label>
              <input
                {...register("dinnerCutoffIst")}
                type="time"
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base outline-none focus:border-primary"
              />
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low rounded-3xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">verified_user</span>
            FSSAI & Payout Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                14-Digit FSSAI Number
              </label>
              <input
                {...register("fssaiNumber")}
                placeholder="20726031001234"
                maxLength={14}
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base font-mono outline-none focus:border-primary"
              />
              {errors.fssaiNumber && <p className="text-xs text-error font-semibold ml-1">{errors.fssaiNumber.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                FSSAI Expiry Date
              </label>
              <input
                {...register("fssaiExpiryDate")}
                type="date"
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base outline-none focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                Bank Account Holder Name (Optional)
              </label>
              <input
                {...register("bankAccountName")}
                placeholder="As per bank passbook"
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base outline-none focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                  Account Last 4
                </label>
                <input
                  {...register("bankAccountLast4")}
                  placeholder="4321"
                  maxLength={4}
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base font-mono outline-none focus:border-primary"
                />
                {errors.bankAccountLast4 && <p className="text-xs text-error font-semibold">{errors.bankAccountLast4.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                  IFSC Code
                </label>
                <input
                  {...register("bankIfsc")}
                  placeholder="HDFC0001234"
                  maxLength={11}
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-base font-mono uppercase outline-none focus:border-primary"
                />
                {errors.bankIfsc && <p className="text-xs text-error font-semibold">{errors.bankIfsc.message}</p>}
              </div>
            </div>
          </div>
        </section>
      </div>
    </StepWizard>
  );
};

export default memo(BusinessDetails);
