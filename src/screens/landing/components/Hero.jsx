import { memo } from "react";
import { useNavigate } from "react-router-dom";
import constants from "../../../helpers/constants";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-surface py-20 px-6 sm:px-12 lg:px-24">
      {/* Organic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary-container/30 rounded-full blur-[100px] opacity-70 animate-pulse"
          style={{ animationDuration: "8s" }}
        ></div>
        <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-secondary-container/20 rounded-full blur-[80px] opacity-60"></div>
        {/* Grain overlay for texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
        {/* Text Content */}
        <div className="lg:col-span-6 flex flex-col items-start justify-center space-y-8 relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container-high rounded-full border border-surface-dim/50 shadow-sm backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
            <span className="text-xs font-bold tracking-widest text-on-surface uppercase font-label">Now in your neighborhood</span>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight text-on-surface leading-[1.05] font-headline">
            Find{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary italic font-serif">Homemade</span>
              <span className="absolute bottom-2 left-0 w-full h-4 bg-primary-container/40 -z-0 -rotate-2 transform"></span>
            </span>{" "}
            <br />
            Tiffin That Matches You.
          </h1>

          <p className="text-xl text-on-surface-variant/90 font-body max-w-xl leading-relaxed">
            Discover bespoke, home-style meal subscriptions. Hyper-personalized to your spice tolerance, oil preferences, and dietary lifestyle.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 pt-4 w-full sm:w-auto">
            <button
              onClick={() => navigate(constants.route.discovery)}
              className="group relative overflow-hidden bg-primary text-on-primary px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-500 ease-out flex items-center justify-center gap-3 transform hover:-translate-y-1"
            >
              <span className="relative z-10">Find Your Match</span>
              <span className="material-symbols-outlined relative z-10 group-hover:translate-x-2 transition-transform duration-500">east</span>
              <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            </button>
            <button
              onClick={() => navigate(constants.route.providerOnboarding)}
              className="bg-transparent border border-outline/30 text-on-surface px-10 py-5 rounded-2xl font-bold text-lg hover:bg-surface-container hover:border-outline transition-all duration-300 flex items-center justify-center"
            >
              Become a Provider
            </button>
          </div>
        </div>

        {/* Visual Composition */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-lg aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-700 ease-in-out border border-surface-container-high/50">
            <img
              className="w-full h-full object-cover"
              alt="Artisanal healthy tiffin meal with elegant lighting"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGC12kiIP1q7YMurhqXqG1TEYSIrlFE4T07fjGBHiHCHMl2r8Q7WMWhmQKwL7TF4B4z3CcmtsmWOx500gmVSZKhGHt6U6wGu_UzC5oPJTIroiJcgKIy7lzByu5cuw2baPApKWrcwuB0a3BpmX6yD1lY92770vC21p7V76b6iAEqh_sNayt30DFwaMzo1dQH9xVjDnbd0m3g7QWWIEiQsu4gcmMm2rRawU6iLLHw_KfPXMD-4DTo0eVQ9ghFys2O2mkwPOKzWVFwnpG"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

            {/* Floating UI Element */}
            <div className="absolute bottom-8 left-8 right-8 bg-surface/90 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-white/20 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                  <span className="text-sm font-bold tracking-wide text-on-surface uppercase">AI Curated Match</span>
                </div>
                <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold">98% Fit</span>
              </div>
              <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                Perfectly aligned with your low-oil and mild-spice profile.
              </p>
            </div>
          </div>

          {/* Decorative element */}
          <div
            className="absolute -bottom-6 -right-6 w-32 h-32 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-20 rounded-full animate-spin-slow pointer-events-none"
            style={{ animationDuration: "30s" }}
          ></div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(200%) skewX(-12deg); }
        }
      `}</style>
    </section>
  );
};

export default memo(Hero);
