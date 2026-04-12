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

const Verification = () => {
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
              <span className="text-sm font-semibold">Verification</span>
            </div>
          </div>
        </div>

        {/* Editorial Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
            Final Step: <br />
            <span className="text-primary italic">Identity & Safety.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            Verify your identity and food handling certifications to build trust with your future customers.
          </p>
        </div>

        {/* Verification Cards */}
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

        {/* Footer Actions */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-between p-8 bg-surface-container-lowest rounded-[2.5rem] shadow-sm gap-6 border border-outline-variant/10">
          <button 
            onClick={() => navigate(constants.route.businessDetails)}
            className="flex items-center gap-2 text-on-surface-variant font-bold hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span> Back
          </button>
          <button 
            onClick={() => navigate(constants.route.menuManagement)}
            className="w-full md:w-auto px-12 py-5 bg-gradient-to-br from-primary to-primary-container text-white rounded-full font-black text-lg shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
          >
            Finish Setup <span className="material-symbols-outlined">rocket_launch</span>
          </button>
        </div>
      </main>

      <Footer variant="onboarding" className="mt-20" />
    </div>
  );
}

export default memo(Verification);
