import { memo, useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";

import AttributesStep from "./createPlan/AttributesStep";
import AvailabilityStep from "./createPlan/AvailabilityStep";
import BasicInfoStep from "./createPlan/BasicInfoStep";
import MediaStep from "./createPlan/MediaStep";
import MenuStep from "./createPlan/MenuStep";
import { CREATE_PLAN_DEFAULTS, CREATE_PLAN_STEPS, STEP_VALIDATION_FIELDS, createPlanSchema } from "./createPlan/planSchema";
import PricingStep from "./createPlan/PricingStep";
import ReviewStep from "./createPlan/ReviewStep";
import StepWizard from "../../components/common/StepWizard";
import constants from "../../helpers/constants";
import { apiClient, queryClient, queryKeys, useApiQuery } from "../../helpers/queries";

const STEP_COMPONENTS = {
  basic: BasicInfoStep,
  pricing: PricingStep,
  menu: MenuStep,
  attributes: AttributesStep,
  availability: AvailabilityStep,
  media: MediaStep,
  review: ReviewStep,
};

const DAY_TO_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const INDEX_TO_DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SPICE_TO_NUM = { Mild: 1, Medium: 2, Spicy: 3 };
const NUM_TO_SPICE = { 1: "Mild", 2: "Medium", 3: "Spicy", 4: "Spicy" };
const OIL_TO_NUM = { Low: 1, Medium: 2, High: 3 };
const NUM_TO_OIL = { 1: "Low", 2: "Medium", 3: "High" };

function mapFormToPayload(values) {
  const mealSlot = values.mealType.toLowerCase();
  const minDays = Number.parseInt(values.minDuration, 10) || 7;
  const allowedDurations = [7, 15, 30].filter((d) => d >= minDays);

  const weeklyMenus = Object.entries(values.weeklyMenu || {})
    .map(([day, text]) => {
      const items = String(text || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (items.length === 0) return null;
      return {
        dayOfWeek: DAY_TO_INDEX[day],
        mealSlot,
        itemsJson: items,
      };
    })
    .filter(Boolean);

  return {
    title: values.planName.trim(),
    description: values.description.trim(),
    mealSlot,
    dietType: values.specialTags?.includes("Jain") ? "jain" : "pure_veg",
    cuisineType: values.cuisineType,
    menuType: values.menuType,
    mealComponents: values.mealComponents,
    spiceLevel: SPICE_TO_NUM[values.spiceLevel] ?? 2,
    oilLevel: OIL_TO_NUM[values.oilLevel] ?? 1,
    specialTags: values.specialTags || [],
    availableDays: values.availableDays || [],
    allowSkip: Boolean(values.allowSkip),
    allowPause: Boolean(values.allowPause),
    maxOrdersPerSlot: Number(values.maxOrders) || 20,
    imageUrls: (values.images || []).filter((url) => typeof url === "string" && url.startsWith("http")),
    dailyPricePaise: Math.round(Number(values.dailyPrice) * 100),
    trialPricePaise: values.trialAvailable && values.trialPrice ? Math.round(Number(values.trialPrice) * 100) : null,
    trialDays: 3,
    allowedDurations: allowedDurations.length > 0 ? allowedDurations : [7, 15, 30],
    isActive: !values.isPaused,
    weeklyMenus,
  };
}

function mapPlanToForm(plan) {
  const weeklyMenu = { Mon: "", Tue: "", Wed: "", Thu: "", Fri: "", Sat: "", Sun: "" };
  for (const entry of plan.weeklyMenus || []) {
    const dayKey = INDEX_TO_DAY[entry.dayOfWeek];
    if (dayKey) {
      weeklyMenu[dayKey] = Array.isArray(entry.itemsJson) ? entry.itemsJson.join(", ") : "";
    }
  }

  const mealTypeMap = { lunch: "Lunch", dinner: "Dinner", both: "Both" };
  const minDur = Math.min(...(plan.allowedDurations?.length ? plan.allowedDurations : [7]));
  const minDuration = minDur >= 30 ? "30 days" : minDur >= 15 ? "15 days" : "7 days";
  const images = Array(10).fill(null);
  (plan.imageUrls || []).slice(0, 10).forEach((url, idx) => {
    images[idx] = url;
  });

  return {
    ...CREATE_PLAN_DEFAULTS,
    planName: plan.title || "",
    description: plan.description || "",
    mealType: mealTypeMap[plan.mealSlot] || "Lunch",
    cuisineType: plan.cuisineType || "North Indian",
    dailyPrice: String(Math.round((plan.dailyPricePaise || 0) / 100)),
    minDuration,
    trialAvailable: plan.trialPricePaise != null,
    trialPrice: plan.trialPricePaise != null ? String(Math.round(plan.trialPricePaise / 100)) : "",
    menuType: plan.menuType || "Fixed",
    weeklyMenu,
    mealComponents: plan.mealComponents || CREATE_PLAN_DEFAULTS.mealComponents,
    spiceLevel: NUM_TO_SPICE[plan.spiceLevel] || "Medium",
    oilLevel: NUM_TO_OIL[plan.oilLevel] || "Low",
    specialTags: plan.specialTags || [],
    maxOrders: plan.maxOrdersPerSlot || 20,
    availableDays: plan.availableDays?.length ? plan.availableDays : CREATE_PLAN_DEFAULTS.availableDays,
    isPaused: !plan.isActive,
    allowSkip: plan.allowSkip ?? true,
    allowPause: plan.allowPause ?? true,
    images,
  };
}

const CreatePlan = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editPlanId = searchParams.get("planId");

  const [currentStep, setCurrentStep] = useState(0);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: existingPlanData } = useApiQuery(queryKeys.providerPlan(editPlanId), `/provider/plans/${editPlanId}`, {
    enabled: Boolean(editPlanId),
  });

  const methods = useForm({
    resolver: zodResolver(createPlanSchema),
    defaultValues: CREATE_PLAN_DEFAULTS,
    mode: "onTouched",
  });

  useEffect(() => {
    if (existingPlanData?.plan) {
      methods.reset(mapPlanToForm(existingPlanData.plan));
    }
  }, [existingPlanData, methods]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const activeStep = CREATE_PLAN_STEPS[currentStep];
  const ActiveStepComponent = STEP_COMPONENTS[activeStep.id];

  const handleNext = async () => {
    setSubmitError("");
    const fieldsToValidate = STEP_VALIDATION_FIELDS[activeStep.id] || [];
    if (fieldsToValidate.length > 0) {
      const isValid = await methods.trigger(fieldsToValidate);
      if (!isValid) return;
    }

    if (currentStep < CREATE_PLAN_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    await methods.handleSubmit(async (values) => {
      setIsSubmitting(true);
      try {
        const payload = mapFormToPayload(values);
        if (editPlanId) {
          await apiClient.patch(`/provider/plans/${editPlanId}`, payload);
        } else {
          await apiClient.post("/provider/plans", payload);
        }
        await queryClient.invalidateQueries({ queryKey: queryKeys.providerPlans });
        navigate(constants.route.menuManagement);
      } catch (err) {
        setSubmitError(err?.message || "Could not save meal plan. Please verify your kitchen profile is completed.");
      } finally {
        setIsSubmitting(false);
      }
    })();
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  return (
    <FormProvider {...methods}>
      <StepWizard
        steps={CREATE_PLAN_STEPS}
        currentStep={currentStep}
        onNext={handleNext}
        onBack={handleBack}
        onCancel={() => navigate(-1)}
        nextButtonText={
          currentStep === CREATE_PLAN_STEPS.length - 1
            ? isSubmitting
              ? "Saving Plan..."
              : editPlanId
                ? "Update Plan"
                : "Publish Plan"
            : "Continue"
        }
        helpfulTip='"High protein and low oil tags are currently trending among office workers and PG residents in your area."'
      >
        {submitError && (
          <div className="mb-6 p-4 rounded-2xl bg-error/10 border border-error/20 text-error font-semibold text-sm">
            {submitError}
          </div>
        )}
        <ActiveStepComponent />
      </StepWizard>
    </FormProvider>
  );
};

export default memo(CreatePlan);
