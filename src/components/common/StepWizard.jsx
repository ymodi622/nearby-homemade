import React, { memo, useEffect } from "react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  const stepPercentage = steps.length > 0 ? ((currentStep + 1) / steps.length) * 100 : 0;
  const isLastStep = steps.length > 0 ? currentStep === steps.length - 1 : false;

  const resolvedNextText = nextButtonText || (isLastStep ? "Publish Plan" : "Continue");
  const resolvedNextIcon = nextButtonIcon || (isLastStep ? "rocket" : "east");

  const activeStep = steps[currentStep] || {};
  const resolvedTitle = title || activeStep.title || "";
  const resolvedDescription = description || activeStep.description || "";

  return (
    <div className="bg-surface text-on-surface min-h-screen font-manrope selection:bg-primary/20 selection:text-primary relative flex flex-col">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <Header
        variant="onboarding"
        rightAddon={rightAddon}
        actions={headerActions || (onCancel ? [{ label: "Cancel", onClick: onCancel, variant: "text" }] : [])}
      />

      <main className={`${maxContentWidth} mx-auto px-6 py-12 relative z-10 flex-grow w-full`}>
        {/* Step-by-Step Navigation */}
        {steps.length > 0 && (
          <div className="mb-16">
            <div className="flex justify-between items-center mb-6 relative">
              {/* Background Track for Progress */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-outline-variant/20 rounded-full -z-10"></div>
              {/* Active Progress Track */}
              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full transition-all duration-700 ease-out -z-10"
                style={{ width: `${stepPercentage}%` }}
              ></div>

              {steps.map((step, idx) => {
                const isActive = idx === currentStep;
                const isCompleted = idx < currentStep;

                return (
                  <div
                    key={step.id}
                    className={`flex flex-col items-center gap-3 transition-all duration-500 bg-surface px-2 ${
                      isActive ? "scale-110 translate-y-[-4px]" : isCompleted ? "opacity-100" : "opacity-50"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold transition-all duration-500 ${
                        isActive
                          ? "bg-primary text-white shadow-xl shadow-primary/30 border border-primary/20"
                          : isCompleted
                            ? "bg-primary-container text-on-primary-container shadow-inner"
                            : "bg-surface-container-high text-on-surface-variant border border-outline-variant/30"
                      }`}
                    >
                      {isCompleted ? (
                        <span className="material-symbols-outlined font-black">check</span>
                      ) : /^[0-9]+$/.test(String(step.icon)) ? (
                        <span className="font-headline text-lg">{step.icon}</span>
                      ) : (
                        <span className="material-symbols-outlined">{step.icon}</span>
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-black uppercase tracking-widest hidden md:block transition-colors ${
                        isActive ? "text-primary" : isCompleted ? "text-on-surface" : "text-on-surface-variant"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Editorial Header */}
        {editorialHeader ? (
          <div className="animate-[fade-in_0.5s_ease-out_forwards]">{editorialHeader}</div>
        ) : (
          resolvedTitle && (
            <div className="mb-12 text-center animate-[fade-in_0.5s_ease-out_forwards]">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-4">{resolvedTitle}</h1>
              {resolvedDescription && <p className="text-on-surface-variant font-body text-lg max-w-2xl mx-auto">{resolvedDescription}</p>}
            </div>
          )
        )}

        {/* Form Container (Glassmorphic) */}
        <div className="bg-white/80 backdrop-blur-2xl rounded-[3rem] p-8 md:p-12 shadow-[0_40px_100px_rgba(142,78,20,0.06)] border border-white/60 animate-[slide-up_0.6s_ease-out_forwards] relative overflow-hidden">
          {/* Subtle accent glow inside form container */}
          <div className="absolute top-[-5%] right-[-5%] w-[30%] h-[30%] bg-secondary/5 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="relative z-10 transition-all duration-500 ease-in-out">{children}</div>

          {/* Form Actions */}
          <div className="mt-16 pt-8 border-t border-outline-variant/20 flex flex-col-reverse sm:flex-row items-center justify-between gap-6 relative z-10">
            <button
              onClick={onBack}
              disabled={(currentStep === 0 && !showBackOnFirstStep) || disableBack}
              className={`flex items-center justify-center sm:justify-start gap-2 px-8 py-4 w-full sm:w-auto rounded-2xl font-bold transition-all group ${
                (currentStep === 0 && !showBackOnFirstStep) || disableBack
                  ? "opacity-0 pointer-events-none"
                  : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface border border-outline-variant/30 hover:border-outline-variant/50"
              }`}
            >
              <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">{backButtonIcon}</span>
              {backButtonText}
            </button>
            <button
              onClick={onNext}
              disabled={disableNext}
              className="w-full sm:w-auto px-12 py-4 bg-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:pointer-events-none disabled:hover:scale-100 group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>
              {resolvedNextText}
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">{resolvedNextIcon}</span>
            </button>
          </div>
        </div>

        {/* Helpful Tip */}
        {helpfulTip && (
          <div className="mt-12 max-w-xl mx-auto bg-amber-50/50 backdrop-blur-md border border-amber-200/50 rounded-2xl p-6 flex gap-4 animate-[fade-in_1s_ease-out_forwards]">
            <span className="material-symbols-outlined text-amber-600 mt-0.5">lightbulb</span>
            <p className="text-sm text-amber-800/80 font-medium italic">{helpfulTip.replace(/"/g, "")}</p>
          </div>
        )}
      </main>

      <div className="relative z-10">
        <Footer variant={footerVariant} className="mt-auto" sections={footerSections} />
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default memo(StepWizard);
