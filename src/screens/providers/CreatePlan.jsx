import { memo, useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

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

const STEP_COMPONENTS = {
  basic: BasicInfoStep,
  pricing: PricingStep,
  menu: MenuStep,
  attributes: AttributesStep,
  availability: AvailabilityStep,
  media: MediaStep,
  review: ReviewStep,
};

const CreatePlan = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const methods = useForm({
    resolver: zodResolver(createPlanSchema),
    defaultValues: CREATE_PLAN_DEFAULTS,
    mode: "onTouched",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const activeStep = CREATE_PLAN_STEPS[currentStep];
  const ActiveStepComponent = STEP_COMPONENTS[activeStep.id];

  const handleNext = async () => {
    const fieldsToValidate = STEP_VALIDATION_FIELDS[activeStep.id] || [];
    if (fieldsToValidate.length > 0) {
      const isValid = await methods.trigger(fieldsToValidate);
      if (!isValid) return;
    }

    if (currentStep < CREATE_PLAN_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    await methods.handleSubmit(() => {
      navigate(constants.route.menuManagement);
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
        helpfulTip='"High protein and low oil tags are currently trending among office workers and PG residents in your area."'
      >
        <ActiveStepComponent />
      </StepWizard>
    </FormProvider>
  );
};

export default memo(CreatePlan);
