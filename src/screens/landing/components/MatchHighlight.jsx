import { memo } from 'react';

const MatchHighlight = () => {
  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 bg-surface-container-lowest relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        {/* Content Side */}
        <div className="lg:w-1/2 space-y-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="material-symbols-outlined text-primary text-sm font-light">auto_awesome</span>
            <span className="text-xs font-bold text-primary tracking-widest uppercase font-label">
              Proprietary Engine
            </span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] text-on-surface font-headline">
            Your "Best Match" <br />
            <span className="text-secondary italic font-serif">is just a click away.</span>
          </h2>
          
          <p className="text-xl text-on-surface-variant leading-relaxed font-body">
            Our exclusive <strong className="text-primary font-bold">TiffinScore™</strong> technology analyzes over 50 data points—from cooking temperature to oil brand—ensuring your subscription feels exactly like home.
          </p>
          
          <ul className="space-y-6 pt-4">
            {[
              { text: 'Personalized Heat-Mapping (Mild to Extra Spicy)', icon: 'local_fire_department' },
              { text: 'Direct Provider Communication & Feedback Loop', icon: 'forum' },
              { text: 'Allergen & Dietary Restriction Guardrails', icon: 'shield_with_heart' }
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
                  <span className="material-symbols-outlined text-primary group-hover:text-on-primary text-xl transition-colors duration-300 font-light">{item.icon}</span>
                </div>
                <span className="font-bold text-lg text-on-surface-variant font-body">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual / UI Side */}
        <div className="lg:w-1/2 w-full relative z-10">
          <div className="bg-surface p-8 sm:p-10 rounded-[3rem] shadow-2xl border border-outline-variant/40 relative overflow-hidden group">
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/40 to-transparent pointer-events-none z-10"></div>
            
            <div className="relative z-20 flex flex-col gap-8">
              <div className="flex justify-between items-center border-b border-surface-container-highest pb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                  <h4 className="font-bold text-xl font-headline">Best Match For You</h4>
                </div>
                <span className="bg-primary text-on-primary px-4 py-1.5 rounded-full text-xs font-black tracking-widest shadow-lg shadow-primary/30">
                  99% FIT
                </span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <img
                  className="w-40 h-40 rounded-3xl object-cover shadow-xl transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  alt="High-end food photography of a tiffin meal"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxW24DzpvkMSBVJDVK-dnj3g_ReTT-tIS77SwjeR1XyeWbcUiOKaWXkUpBw_HmNg_PPd4Kw-Zpc5E4JRBC3NwMxq0NahHForFxvpE88GlPDyfA6ZGhTXkKQf84nVigsetB3vGtxvnB6Jtac9BfTFzZnNzfWxc1mbT-9nZCFSy15vQb9Niju4AlShJ46Ex8UiqtO3uLldurTio9_F2GBkDu3Xiv_h9bPqT5fD0PTOTKunnRoD6-6AxiKjmLfUXSpNToXXSRVW6g_nQ-"
                />
                <div className="flex-1 space-y-4 w-full">
                  <div className="h-5 w-3/4 bg-surface-container-high rounded-full overflow-hidden relative">
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                  </div>
                  <div className="h-5 w-1/2 bg-surface-container-high rounded-full"></div>
                  <div className="flex gap-3 pt-4">
                    <div className="h-8 w-20 bg-secondary-container/50 rounded-full"></div>
                    <div className="h-8 w-20 bg-secondary-container/50 rounded-full"></div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-surface-container-low rounded-3xl space-y-6 border border-surface-dim/30">
                <div>
                  <div className="flex justify-between text-sm font-bold text-on-surface mb-3">
                    <span className="uppercase tracking-widest text-xs">Spice Intensity</span>
                    <span className="text-primary">Med-Low</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden relative">
                    <div className="w-1/3 h-full bg-gradient-to-r from-primary-container to-primary rounded-full relative">
                       <div className="absolute right-0 top-0 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm font-bold text-on-surface mb-3">
                    <span className="uppercase tracking-widest text-xs">Health Score</span>
                    <span className="text-secondary">Excellent</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden relative">
                    <div className="w-[85%] h-full bg-gradient-to-r from-secondary-container to-secondary rounded-full relative">
                       <div className="absolute right-0 top-0 w-3 h-3 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(MatchHighlight);
