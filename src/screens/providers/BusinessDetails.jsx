import { memo } from "react";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import StepWizard from "../../components/common/StepWizard";

const STEPS = [
  { id: "registration", title: "Registration", icon: "1" },
  { id: "business", title: "Business Details", icon: "2" },
  { id: "verification", title: "Verification", icon: "3" },
];

const BusinessDetails = () => {
  const navigate = useNavigate();

  const editorialHeader = (
    <div className="mb-12">
      <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
        Tell us about your <br />
        <span className="text-primary italic">culinary business.</span>
      </h1>
      <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
        Provide your business details to help customers identify your unique food service and location.
      </p>
    </div>
  );

  return (
    <StepWizard
      steps={STEPS}
      currentStep={1}
      editorialHeader={editorialHeader}
      onNext={() => navigate(constants.route.verification)}
      onBack={() => navigate(constants.route.providerOnboarding)}
      nextButtonText="Save and Continue"
      nextButtonIcon="arrow_forward"
      rightAddon={
        <div className="flex items-center gap-4">
          <span className="text-on-surface-variant text-sm font-medium">Need help?</span>
        </div>
      }
      headerActions={[{ label: "Support", onClick: () => {}, variant: "text" }]}
      maxContentWidth="max-w-5xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 space-y-8">
          <section className="bg-surface-container-low rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">storefront</span>
              Business Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Kitchen Name</label>
                <input
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="e.g. Maria's Homemade Delights"
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Contact Number</label>
                <input
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Business Address</label>
                <div className="relative">
                  <input
                    className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 pl-12 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                    placeholder="Full street address, City, State, Zip"
                    type="text"
                  />
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">location_on</span>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-surface-container-low rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">restaurant_menu</span>
              Meal Specialization
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["North Indian", "South Indian", "Continental", "Healthy/Diet"].map((type) => (
                <label
                  key={type}
                  className="relative flex flex-col items-center justify-center p-6 bg-surface-container-lowest rounded-2xl border-2 border-transparent cursor-pointer hover:border-primary/30 transition-colors"
                >
                  <input className="absolute top-3 right-3 rounded-full text-primary focus:ring-primary h-5 w-5" type="checkbox" />
                  <span className="material-symbols-outlined text-4xl mb-2 text-on-surface-variant">restaurant</span>
                  <span className="font-bold text-sm text-center">{type}</span>
                </label>
              ))}
            </div>
          </section>
        </div>
      </div>
    </StepWizard>
  );
};

export default memo(BusinessDetails);
