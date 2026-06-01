import { memo } from "react";

const Reports = () => {
  return (
    <div className="w-full max-w-5xl animate-[fade-in_0.5s_ease-out]">
      {/* Editorial Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline tracking-tight mb-2">
            Monthly <span className="italic font-serif text-primary">Insights</span>
          </h1>
          <p className="text-on-surface-variant font-body">Your culinary journey and subscription stats for May 2026.</p>
        </div>
        <div className="bg-surface-container-high/50 backdrop-blur-sm border border-surface-dim/30 px-6 py-3 rounded-full flex items-center gap-4 shadow-inner">
          <span className="material-symbols-outlined text-on-surface-variant text-[20px]">calendar_month</span>
          <span className="font-bold text-sm tracking-wide">May 2026</span>
          <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors text-[20px]">
            expand_more
          </span>
        </div>
      </header>

      {/* Editorial Bento Grid for Data */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Main Highlight Stat */}
        <section className="xl:col-span-2 bg-gradient-to-br from-primary to-primary-container text-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-primary/20 relative overflow-hidden group">
          <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-white/10 rounded-full blur-[80px] group-hover:scale-110 transition-transform duration-1000"></div>

          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-2 mb-8">
                <span className="material-symbols-outlined bg-white/20 p-2 rounded-xl backdrop-blur-md">account_balance_wallet</span>
                <span className="text-xs font-black uppercase tracking-[0.2em] opacity-90">Total Spent</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 font-headline">
                <span className="text-3xl md:text-5xl opacity-80 align-top mr-2">₹</span>
                4,250
              </h2>
            </div>

            <div className="flex items-end justify-between mt-12 pt-8 border-t border-white/20">
              <div>
                <p className="text-sm opacity-80 mb-1">Compared to last month</p>
                <div className="flex items-center gap-2 font-bold text-lg">
                  <span className="material-symbols-outlined text-white bg-secondary/80 rounded-full text-[16px] p-0.5">arrow_downward</span>
                  12% Lower
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-80 mb-1">Total Meals</p>
                <p className="font-bold text-3xl font-headline">28</p>
              </div>
            </div>
          </div>
        </section>

        {/* Vertical Progress Stat */}
        <section className="bg-surface-container-lowest p-8 md:p-10 rounded-[2.5rem] border border-outline-variant/30 shadow-[0_20px_40px_rgba(142,78,20,0.04)] flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-secondary bg-secondary/10 p-2 rounded-xl">eco</span>
            <h3 className="font-bold font-headline text-lg">Dietary Split</h3>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span>Vegetarian</span>
                <span>65%</span>
              </div>
              <div className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-secondary rounded-full w-[65%] relative">
                  <div className="absolute inset-0 bg-white/20 w-1/2 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span>Non-Vegetarian</span>
                <span>35%</span>
              </div>
              <div className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-primary rounded-full w-[35%] relative">
                  <div className="absolute inset-0 bg-white/20 w-1/2 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="space-y-2 opacity-40">
              <div className="flex justify-between text-sm font-bold">
                <span>Jain</span>
                <span>0%</span>
              </div>
              <div className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-outline rounded-full w-[0%]"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Favorite Providers List */}
        <section className="md:col-span-2 xl:col-span-1 bg-white/60 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/60 shadow-[0_20px_40px_rgba(142,78,20,0.04)]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold font-headline text-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-xl">star</span>
              Top Kitchens
            </h3>
            <span className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline cursor-pointer">View All</span>
          </div>

          <div className="space-y-4">
            {[
              { name: "Asha Aunty's Kitchen", meals: 15, amt: "₹2,250", initial: "A" },
              { name: "Spice Route Tiffins", meals: 8, amt: "₹1,400", initial: "S" },
              { name: "Healthy Bites", meals: 5, amt: "₹600", initial: "H" },
            ].map((provider, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 rounded-[1.5rem] hover:bg-surface-container-low transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-[1rem] bg-surface-container-high text-primary font-bold font-headline flex items-center justify-center border border-outline-variant/20 shadow-sm group-hover:scale-110 transition-transform">
                  {provider.initial}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-on-surface truncate text-sm">{provider.name}</h4>
                  <p className="text-xs text-on-surface-variant truncate">{provider.meals} Meals ordered</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">{provider.amt}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TiffinScore Graphic */}
        <section className="md:col-span-2 xl:col-span-2 bg-inverse-surface text-inverse-on-surface p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-10">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05] pointer-events-none"></div>

          <div className="relative z-10 w-40 h-40 shrink-0">
            {/* CSS Circular Progress Mockup */}
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90 drop-shadow-2xl">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#F4A261"
                strokeWidth="8"
                strokeDasharray="283"
                strokeDashoffset="28"
                strokeLinecap="round"
                className="animate-[stroke_1.5s_ease-out_forwards]"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black font-headline text-primary-fixed">92</span>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Score</span>
            </div>
          </div>

          <div className="relative z-10 text-center md:text-left">
            <h3 className="text-3xl font-bold font-headline mb-3 text-white">Your TiffinScore™ is Excellent</h3>
            <p className="text-inverse-on-surface/70 leading-relaxed font-body max-w-lg mb-6">
              You've consistently picked highly-rated home kitchens with exceptional hygiene standards. Your profile match accuracy is up by 15% this
              month!
            </p>
            <button className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl font-bold text-sm transition-colors border border-white/20 shadow-sm">
              How is this calculated?
            </button>
          </div>
        </section>
      </div>

      <style>{`
        @keyframes stroke {
          from { stroke-dashoffset: 283; }
          to { stroke-dashoffset: 28; }
        }
      `}</style>
    </div>
  );
};

export default memo(Reports);
