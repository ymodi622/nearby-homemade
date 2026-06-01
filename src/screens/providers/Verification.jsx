import { memo } from "react";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import StepWizard from "../../components/common/StepWizard";

const STEPS = [
  { id: "registration", title: "Registration", icon: "1" },
  { id: "business", title: "Business Details", icon: "2" },
  { id: "verification", title: "Verification", icon: "3" },
];

const Verification = () => {
  const navigate = useNavigate();

  const editorialHeader = (
    <div className="mb-12">
      <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
        Final Step: <br />
        <span className="text-primary italic">Identity & Safety.</span>
      </h1>
      <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
        Verify your identity and food handling certifications to build trust with your future customers.
      </p>
    </div>
  );

  return (
    <StepWizard
      steps={STEPS}
      currentStep={2}
      editorialHeader={editorialHeader}
      onNext={() => navigate(constants.route.menuManagement)}
      onBack={() => navigate(constants.route.businessDetails)}
      nextButtonText="Finish Setup"
      nextButtonIcon="rocket_launch"
      rightAddon={
        <div className="flex items-center gap-4">
          <span className="text-on-surface-variant text-sm font-medium">Need help?</span>
        </div>
      }
      headerActions={[{ label: "Support", onClick: () => {}, variant: "text" }]}
      maxContentWidth="max-w-5xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-surface-container-low rounded-3xl p-8 shadow-sm border border-transparent hover:border-primary/20 transition-all group cursor-pointer">
          <div className="w-16 h-16 bg-surface-container-highest rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 group-hover:scale-110 transition-all">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary">badge</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">ID Verification</h2>
          <p className="text-on-surface-variant mb-8 leading-relaxed">Upload a government issued ID (Passport, Driver's License, or National ID).</p>
          <button className="inline-flex items-center gap-2 font-black text-primary uppercase tracking-widest text-sm">
            Upload Document <span className="material-symbols-outlined">upload</span>
          </button>
        </section>

        <section className="bg-surface-container-low rounded-3xl p-8 shadow-sm border border-transparent hover:border-primary/20 transition-all group cursor-pointer">
          <div className="w-16 h-16 bg-surface-container-highest rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 group-hover:scale-110 transition-all">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary">verified_user</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Food Safety License</h2>
          <p className="text-on-surface-variant mb-8 leading-relaxed">Upload your local kitchen operating license or food safety certification.</p>
          <button className="inline-flex items-center gap-2 font-black text-primary uppercase tracking-widest text-sm">
            Upload Document <span className="material-symbols-outlined">upload</span>
          </button>
        </section>
      </div>
    </StepWizard>
  );
};

export default memo(Verification);
