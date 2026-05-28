import { memo,  useEffect } from "react";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

function injectAssets() {
  if (!document.getElementById("manrope-font")) {
    const l = document.createElement("link");
    l.id = "manrope-font";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap";
    document.head.appendChild(l);
  }
  if (!document.getElementById("material-icons")) {
    const l = document.createElement("link");
    l.id = "material-icons";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap";
    document.head.appendChild(l);
  }
}

const BusinessDetails = () => {
  const navigate = useNavigate();

  useEffect(() => {
    injectAssets();
  }, []);

  return (
    <div className="light bg-surface text-on-surface min-h-screen font-manrope">
      <Header 
        variant="onboarding"
        rightAddon={
          <div className="flex items-center gap-4">
            <span className="text-on-surface-variant text-sm font-medium">Need help?</span>
          </div>
        }
        actions={[
          { label: "Support", onClick: () => {}, variant: "text" }
        ]}
      />

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Progress Stepper */}
        <div className="flex flex-col md:flex-row justify-between mb-16 gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-primary">Step 1</span>
              <span className="text-sm font-semibold">Registration</span>
            </div>
            <div className="hidden md:block h-px bg-outline-variant/30 flex-1 ml-4"></div>
          </div>
          <div className="flex items-center gap-4 flex-1">
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">2</div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-primary">Step 2</span>
              <span className="text-sm font-semibold">Business Details</span>
            </div>
            <div className="hidden md:block h-px bg-outline-variant/30 flex-1 ml-4"></div>
          </div>
          <div className="flex items-center gap-4 flex-1">
            <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold">3</div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Step 3</span>
              <span className="text-sm font-semibold">Verification</span>
            </div>
          </div>
        </div>

        {/* Editorial Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
            Tell us about your <br />
            <span className="text-primary italic">culinary business.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            Provide your business details to help customers identify your unique food service and location.
          </p>
        </div>

        {/* Bento Grid Form Layout */}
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
                  <input className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none" placeholder="e.g. Maria's Homemade Delights" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Contact Number</label>
                  <input className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none" placeholder="+1 (555) 000-0000" type="tel" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Business Address</label>
                  <div className="relative">
                    <input className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 pl-12 text-lg focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Full street address, City, State, Zip" type="text" />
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
                {['North Indian', 'South Indian', 'Continental', 'Healthy/Diet'].map((type) => (
                  <label key={type} className="relative flex flex-col items-center justify-center p-6 bg-surface-container-lowest rounded-2xl border-2 border-transparent cursor-pointer hover:border-primary/30 transition-colors">
                    <input className="absolute top-3 right-3 rounded-full text-primary focus:ring-primary h-5 w-5" type="checkbox" />
                    <span className="material-symbols-outlined text-4xl mb-2 text-on-surface-variant">restaurant</span>
                    <span className="font-bold text-sm text-center">{type}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-between p-8 bg-surface-container-lowest rounded-[2.5rem] shadow-sm gap-6 border border-outline-variant/10">
          <button 
            onClick={() => navigate(constants.route.providerOnboarding)}
            className="flex items-center gap-2 text-on-surface-variant font-bold hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span> Back
          </button>
          <button 
            onClick={() => navigate(constants.route.verification)}
            className="w-full md:w-auto px-12 py-5 bg-primary text-white rounded-full font-black text-lg shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
          >
            Save and Continue <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </main>

      <Footer variant="onboarding" className="mt-20" />
    </div>
  );
}

export default memo(BusinessDetails);
