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

const MenuAndPlans = () => {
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
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">3</div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-primary">Step 3</span>
              <span className="text-sm font-semibold">Menu & Plans</span>
            </div>
            <div className="hidden md:block h-px bg-outline-variant/30 flex-1 ml-4"></div>
          </div>
          <div className="flex items-center gap-4 flex-1 opacity-40">
            <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold">4</div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Step 4</span>
              <span className="text-sm font-semibold">Verification</span>
            </div>
          </div>
        </div>

        {/* Editorial Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
            Design your <br />
            <span className="text-primary italic">subscription plans.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            Create flexible tiffin plans that work for your kitchen and your customers.
          </p>
        </div>

        {/* Bento Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-surface-container-low rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">add_task</span>
                Create Basic Plan
              </h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Plan Title</label>
                  <input className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none" placeholder="e.g. Executive Lunch Tiffin" type="text" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Daily Price ($)</label>
                    <input className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none" placeholder="10.00" type="number" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">Monthly Goal ($)</label>
                    <input className="w-full bg-surface-container-lowest border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:ring-primary focus:border-primary transition-all outline-none" placeholder="250.00" type="number" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">What's Included?</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['Rice', 'Dal', 'Roti', 'Curry', 'Salad', 'Sweet'].map(item => (
                      <button key={item} className="px-4 py-2 rounded-full border border-outline-variant/30 text-sm font-bold hover:bg-primary/10 hover:border-primary transition-all">
                        + {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="bg-primary/5 p-8 rounded-3xl border border-primary/20">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">info</span>
                Plan Tips
              </h3>
              <ul className="space-y-4 mb-8">
                <li className="flex gap-3 text-sm text-on-surface-variant leading-relaxed">
                  <span className="material-symbols-outlined text-primary text-sm pt-0.5">check_circle</span>
                  Offering a weekly discount increases retention by 40%.
                </li>
                <li className="flex gap-3 text-sm text-on-surface-variant leading-relaxed">
                  <span className="material-symbols-outlined text-primary text-sm pt-0.5">check_circle</span>
                  Clear descriptions of "What's Included" reduce customer queries.
                </li>
              </ul>
              <button 
                onClick={() => navigate(constants.route.createPlan)}
                className="w-full py-4 bg-primary text-white rounded-2xl font-black text-sm shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">design_services</span>
                Open Full Plan Designer
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-between p-8 bg-surface-container-lowest rounded-[2.5rem] shadow-sm gap-6 border border-outline-variant/10">
          <button 
            onClick={() => navigate(constants.route.businessDetails)}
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

export default memo(MenuAndPlans);
