import { memo } from "react";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import StepWizard from "../../components/common/StepWizard";

const STEPS = [
  { id: "registration", title: "Registration", icon: "1" },
  { id: "business", title: "Business Details", icon: "2" },
  { id: "verification", title: "Verification", icon: "3" },
];

const OnBoarding = () => {
  const navigate = useNavigate();

  const editorialHeader = (
    <div className="mb-12">
      <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
        Bring your kitchen <br />
        <span className="text-primary italic">to the digital world.</span>
      </h1>
      <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
        Let's set up your profile. This information helps hungry subscribers
        find your unique homemade meals.
      </p>
    </div>
  );

  const footerSections = [
    {
      title: "Community",
      links: [
        { label: "Provider Forum", href: "#" },
        { label: "Success Stories", href: "#" },
        { label: "Help Center", href: "#" }
      ]
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Food Safety", href: "#" }
      ]
    },
    {
      title: "Contact",
      links: [
        { label: "support@tiffinai.com", href: "mailto:support@tiffinai.com" }
      ]
    }
  ];

  return (
    <StepWizard
      steps={STEPS}
      currentStep={0}
      editorialHeader={editorialHeader}
      onNext={() => navigate(constants.route.businessDetails)}
      onBack={() => navigate(constants.route.landing)}
      showBackOnFirstStep={true}
      backButtonText="Save and Exit"
      backButtonIcon="arrow_back"
      nextButtonText="Save and Continue"
      nextButtonIcon="arrow_forward"
      rightAddon={
        <div className="flex items-center gap-4">
          <span className="text-on-surface-variant text-sm font-medium">Need help?</span>
        </div>
      }
      headerActions={[{ label: "Support", onClick: () => {}, variant: "text" }]}
      footerSections={footerSections}
      maxContentWidth="max-w-5xl"
    >
      <div className="max-w-2xl mx-auto">
        <section className="bg-surface-container-low rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">
              storefront
            </span>
            Basic Information
          </h2>
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                Provider Name
              </label>
              <input
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                placeholder="e.g. Maria Rodriguez"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                Kitchen Name
              </label>
              <input
                className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                placeholder="e.g. Maria's Homemade Delights"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                Location
              </label>
              <div className="relative">
                <input
                  className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 pl-12 text-lg focus:ring-primary focus:border-primary transition-all outline-none"
                  placeholder="Your kitchen's address"
                  type="text"
                />
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  location_on
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </StepWizard>
  );
};

export default memo(OnBoarding);
