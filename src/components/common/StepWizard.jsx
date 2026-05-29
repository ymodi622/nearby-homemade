import React, { memo, useEffect } from "react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import { injectAssets } from '../../helpers/injectAssets';

const StepWizard = ({
  steps = [],
  currentStep = 0,
  title,
  description,
  onNext,
  onBack,
  onCancel,
  rightAddon,
  headerActions,
  helpfulTip,
  maxContentWidth = "max-w-4xl",
  nextButtonText,
  backButtonText = "Back",
  nextButtonIcon,
  backButtonIcon = "west",
  disableNext = false,
  disableBack = false,
  showBackOnFirstStep = false,
  footerVariant = "onboarding",
  footerSections,
  editorialHeader,
  children,
}) => {
  useEffect(() => {
    injectAssets();
    window.scrollTo(0, 0);
  }, [currentStep]);

  const stepPercentage = steps.length > 0 ? ((currentStep + 1) / steps.length) * 100 : 0;
  const isLastStep = steps.length > 0 ? currentStep === steps.length - 1 : false;

  const resolvedNextText = nextButtonText || (isLastStep ? "Publish Plan" : "Continue");
  const resolvedNextIcon = nextButtonIcon || (isLastStep ? "rocket" : "east");

  const activeStep = steps[currentStep] || {};
  const resolvedTitle = title || activeStep.title || "";
  const resolvedDescription = description || activeStep.description || "";

  return (
    <div className="light bg-surface text-on-surface min-h-screen font-manrope">
      <Header 
        variant="onboarding"
        rightAddon={rightAddon}
        actions={headerActions || (onCancel ? [{ label: "Cancel", onClick: onCancel, variant: "text" }] : [])}
      />

      <main className={`${maxContentWidth} mx-auto px-6 py-12`}>
        {/* Step-by-Step Navigation */}
        {steps.length > 0 && (
          <div className="mb-12">
            <div className="flex justify-between mb-4">
              {steps.map((step, idx) => (
                <div 
                  key={step.id} 
                  className={`flex flex-col items-center gap-2 transition-all duration-500 ${
                    idx === currentStep ? 'scale-110' : idx < currentStep ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                    idx === currentStep 
                      ? 'bg-primary text-white shadow-lg' 
                      : idx < currentStep 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-surface-container-high text-on-surface-variant'
                  }`}>
                    {idx < currentStep ? (
                      <span className="material-symbols-outlined">check</span>
                    ) : (
                      /^[0-9]+$/.test(String(step.icon)) ? (
                        <span>{step.icon}</span>
                      ) : (
                        <span className="material-symbols-outlined">{step.icon}</span>
                      )
                    )}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-tighter hidden md:block ${
                    idx === currentStep ? 'text-primary' : 'text-on-surface-variant'
                  }`}>
                    {step.title}
                  </span>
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
        )}

        {/* Editorial Header */}
        {editorialHeader ? (
          editorialHeader
        ) : (
          resolvedTitle && (
            <div className="mb-10 text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">
                {resolvedTitle}
              </h1>
              {resolvedDescription && (
                <p className="text-on-surface-variant">
                  {resolvedDescription}
                </p>
              )}
            </div>
          )
        )}

        {/* Form Container */}
        <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-surface-container-high/50 border border-outline-variant/10">
          {children}

          {/* Form Actions */}
          <div className="mt-12 flex items-center justify-between gap-6">
            <button 
              onClick={onBack}
              disabled={(currentStep === 0 && !showBackOnFirstStep) || disableBack}
              className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all ${
                (currentStep === 0 && !showBackOnFirstStep) || disableBack 
                  ? 'opacity-0 pointer-events-none' 
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined">{backButtonIcon}</span> {backButtonText}
            </button>
            <button 
              onClick={onNext}
              disabled={disableNext}
              className="flex-1 md:flex-none px-12 py-5 bg-on-surface text-surface rounded-2xl font-black text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:pointer-events-none"
            >
              {resolvedNextText}
              <span className="material-symbols-outlined">{resolvedNextIcon}</span>
            </button>
          </div>
        </div>

        {/* Helpful Tip */}
        {helpfulTip && (
          <div className="mt-12 text-center p-8">
             <p className="text-sm text-on-surface-variant font-medium max-w-lg mx-auto italic">
              {helpfulTip}
             </p>
          </div>
        )}
      </main>

      <Footer variant={footerVariant} className="mt-12" sections={footerSections} />
    </div>
  );
};

export default memo(StepWizard);
