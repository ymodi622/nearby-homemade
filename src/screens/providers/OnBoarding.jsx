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
    l.href =
      "https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap";
    document.head.appendChild(l);
  }
  if (!document.getElementById("material-icons")) {
    const l = document.createElement("link");
    l.id = "material-icons";
    l.rel = "stylesheet";
    l.href =
      "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap";
    document.head.appendChild(l);
  }
}

const OnBoarding = () => {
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
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
              1
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-primary">
                Step 1
              </span>
              <span className="text-sm font-semibold">Registration</span>
            </div>
            <div className="hidden md:block h-px bg-outline-variant/30 flex-1 ml-4"></div>
          </div>
          <div className="flex items-center gap-4 flex-1">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold">
              2
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">
                Step 2
              </span>
              <span className="text-sm font-semibold">Business Details</span>
            </div>
            <div className="hidden md:block h-px bg-outline-variant/30 flex-1 ml-4"></div>
          </div>
          <div className="flex items-center gap-4 flex-1">
            <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold">
              3
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">
                Step 3
              </span>
              <span className="text-sm font-semibold">Verification</span>
            </div>
          </div>
        </div>

        {/* Editorial Header */}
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

        {/* Bento Grid Form Layout */}
        <div className="max-w-2xl mx-auto">
          {/* Basic Info Section */}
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

        {/* Footer Actions */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-between p-8 bg-surface-container-lowest rounded-[2.5rem] shadow-[0_20px_50px_rgba(142,78,20,0.1)] gap-6">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-on-surface-variant font-bold hover:text-primary transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
              Save and Exit
            </button>
          </div>
          <button 
            onClick={() => navigate(constants.route.businessDetails)}
            className="w-full md:w-auto px-12 py-5 bg-primary text-white rounded-full font-black text-lg shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
          >
            Save and Continue <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </main>



      <Footer 
        className="mt-20"
        sections={[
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
        ]}
      />
    </div>
  );
}
export default memo(OnBoarding);
