import { memo } from 'react';
import { testimonials } from '../landingData';

const Testimonials = () => {
  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 bg-surface-container-low border-y border-surface-dim/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="material-symbols-outlined text-secondary text-4xl mb-4 font-light">format_quote</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline">
            Trusted by Thousands
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-8 rounded-full"></div>
        </div>
        
        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-8 -mx-6 px-6 md:mx-0 md:px-0 md:overflow-visible no-scrollbar">
          {testimonials.map((t, index) => (
            <div 
              key={t.name} 
              className={`min-w-[85vw] md:min-w-0 snap-center bg-surface p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-secondary/5 transition-shadow duration-500 relative ${index === 1 ? 'md:mt-12 lg:mt-0' : ''}`}
            >
              <div className="flex gap-1 text-primary mb-8">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-base"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-on-surface-variant font-body text-lg leading-relaxed mb-10 italic">
                {t.quote}
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-surface-container-highest mt-auto">
                <div className="w-14 h-14 bg-surface-container-high rounded-full overflow-hidden border-2 border-surface-container">
                  <img className="w-full h-full object-cover" alt={t.name} src={t.img} />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface font-headline">{t.name}</h4>
                  <p className="text-xs text-secondary font-label uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default memo(Testimonials);
