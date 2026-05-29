import { memo } from 'react';

const FeaturesBento = () => {
  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-auto gap-6 md:gap-8">
        
        {/* Large Feature - Trust */}
        <div className="md:col-span-8 bg-surface-container rounded-[2.5rem] p-10 md:p-14 flex flex-col justify-end relative overflow-hidden group min-h-[400px]">
          {/* Subtle noise texture */}
          <div className="absolute inset-0 opacity-[0.04] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
          
          <div className="absolute top-0 right-0 p-8 transform group-hover:scale-110 transition-transform duration-700 ease-out">
            <span className="material-symbols-outlined text-[8rem] text-primary/10" style={{ fontVariationSettings: "'FILL' 1" }}>
              health_and_safety
            </span>
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-extrabold mb-4 font-headline text-on-surface">Meticulously Verified</h3>
            <p className="text-lg text-on-surface-variant max-w-md font-body leading-relaxed">
              Every home kitchen is manually audited. We enforce strict 'Home-Style Health' standards so you can dine with absolute confidence.
            </p>
          </div>
        </div>

        {/* Small Feature - Personalization */}
        <div className="md:col-span-4 bg-secondary/10 rounded-[2.5rem] p-10 md:p-12 flex flex-col justify-between group min-h-[300px] md:min-h-0 relative overflow-hidden">
          <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center shadow-sm group-hover:-rotate-6 transition-transform duration-300">
            <span className="material-symbols-outlined text-secondary text-3xl font-light">tune</span>
          </div>
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-3 font-headline text-on-secondary-container">Hyper-Personalized</h3>
            <p className="text-on-surface-variant leading-relaxed font-body">
              Algorithms that learn your palate better than you do.
            </p>
          </div>
        </div>

        {/* Small Feature - Health First */}
        <div className="md:col-span-5 bg-surface-container-high rounded-[2.5rem] p-10 md:p-12 flex flex-col justify-between group min-h-[300px] md:min-h-0 border border-surface-dim/30 hover:border-outline/30 transition-colors duration-300">
          <div>
            <h3 className="text-2xl font-bold mb-4 font-headline text-on-surface">Health First, Always</h3>
            <p className="text-on-surface-variant leading-relaxed font-body">
              Controlled oil levels, balanced spices, and locally sourced ingredients for every single meal.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-8">
            <span className="bg-surface text-on-surface-variant border border-outline/20 px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase">
              Low Sodium
            </span>
            <span className="bg-surface text-on-surface-variant border border-outline/20 px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase">
              Freshly Made
            </span>
          </div>
        </div>

        {/* Wide Feature - Sustainability */}
        <div className="md:col-span-7 bg-on-surface rounded-[2.5rem] p-10 md:p-14 flex flex-col sm:flex-row items-center justify-between group relative overflow-hidden min-h-[300px] md:min-h-0">
          <div className="absolute inset-0 bg-gradient-to-br from-on-surface to-inverse-surface z-0"></div>
          
          <div className="relative z-10 sm:max-w-[60%]">
            <h3 className="text-3xl font-bold text-surface mb-4 font-headline leading-tight">Sustainable &amp; Honest</h3>
            <p className="text-surface-variant/80 font-body text-lg leading-relaxed">
              Support local homemakers directly while reducing commercial plastic waste.
            </p>
          </div>
          <div className="relative z-10 mt-8 sm:mt-0 transform group-hover:rotate-12 transition-transform duration-700">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-surface/20 flex items-center justify-center backdrop-blur-md bg-white/5">
              <span className="material-symbols-outlined text-[4rem] sm:text-[5rem] text-primary-container font-light">eco</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default memo(FeaturesBento);
