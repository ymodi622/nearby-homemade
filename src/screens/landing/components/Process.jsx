import { memo } from 'react';
import { processSteps } from '../landingData';

const Process = () => {
  return (
    <section id="how-it-works" className="py-32 px-6 sm:px-12 lg:px-24 bg-surface-container-lowest relative overflow-hidden">
      {/* Decorative texture */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-16 md:gap-8 items-end mb-24">
          <div className="md:w-1/2">
            <span className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-6 font-label">
              <span className="w-8 h-px bg-primary"></span> The Process
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface font-headline leading-tight">
              From Kitchen to <br/> <span className="text-secondary italic font-serif">Table, Effortlessly.</span>
            </h2>
          </div>
          <div className="md:w-1/2 pb-2">
            <p className="text-lg text-on-surface-variant max-w-md font-body leading-relaxed border-l-2 border-primary/20 pl-6">
              Our curated platform connects you with passionate local chefs. We handle the matchmaking, you enjoy the authentic taste.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {processSteps.map((step, index) => (
            <div 
              key={step.title} 
              className={`flex flex-col items-start group relative ${index === 1 ? 'md:mt-12' : index === 2 ? 'md:mt-24' : ''}`}
            >
              {/* Connector Line (visible on desktop) */}
              {index < 2 && (
                <div className="hidden md:block absolute top-12 left-24 w-full h-px border-t border-dashed border-outline/30 z-0"></div>
              )}
              
              <div className="relative z-10 w-20 h-20 bg-surface rounded-2xl flex items-center justify-center shadow-lg border border-surface-dim mb-8 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-primary/10 transition-all duration-500 ease-out">
                <span className="material-symbols-outlined text-primary text-3xl font-light">
                  {step.icon}
                </span>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-xs font-bold text-on-surface border border-surface">
                  {index + 1}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-on-surface font-headline">{step.title}</h3>
              <p className="text-on-surface-variant leading-relaxed font-body pr-4">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(Process);
