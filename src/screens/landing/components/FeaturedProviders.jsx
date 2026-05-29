import { memo } from 'react';
import { featuredProviders } from '../landingData';

const FeaturedProviders = () => {
  return (
    <section className="py-32 px-6 sm:px-12 lg:px-24 max-w-7xl mx-auto relative">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="relative">
          <span className="absolute -left-6 top-4 w-2 h-12 bg-primary hidden md:block"></span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline leading-tight">
            Featured Nearby <br/> Providers
          </h2>
          <p className="text-xl text-on-surface-variant mt-4 font-body max-w-lg">
            The most beloved and highly-rated home kitchens in your local community.
          </p>
        </div>
        <button className="group text-primary font-bold flex items-center gap-3 border-b-2 border-primary/30 pb-1 hover:border-primary transition-colors duration-300 tracking-wide uppercase text-sm">
          View all providers 
          <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform duration-300 text-lg">
            east
          </span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {featuredProviders.map((provider) => (
          <div
            key={provider.name}
            className="group bg-surface rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-surface-container-high relative flex flex-col h-full"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-in-out"
                alt={provider.name}
                src={provider.img}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80"></div>
              
              {/* Floating Badge */}
              <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="text-sm font-bold text-on-surface">{provider.rating}</span>
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-1 bg-gradient-to-b from-surface to-surface-container-lowest">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                    Verified Kitchen
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-headline text-on-surface mb-2 group-hover:text-primary transition-colors">{provider.name}</h3>
                <p className="text-on-surface-variant font-body mb-6 pb-6 border-b border-surface-dim/40">{provider.cuisine}</p>
              </div>
              
              <button className="w-full py-4 bg-surface-container text-on-surface rounded-xl font-bold font-label hover:bg-primary hover:text-on-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 uppercase tracking-widest text-xs">
                View Menu
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default memo(FeaturedProviders);
