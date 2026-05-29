import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import constants from '../../../helpers/constants';

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24 max-w-7xl mx-auto">
      <div className="relative rounded-[3rem] p-12 md:p-20 text-center overflow-hidden bg-inverse-surface shadow-2xl">
        {/* Organic Soft Glow Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[50%] -left-[10%] w-[80%] h-[150%] bg-primary/40 rounded-[100%] blur-[120px] mix-blend-screen transform rotate-12"></div>
          <div className="absolute -bottom-[50%] -right-[10%] w-[70%] h-[150%] bg-secondary/30 rounded-[100%] blur-[120px] mix-blend-screen transform -rotate-12"></div>
          {/* Subtle noise over the gradient */}
          <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
            <span className="material-symbols-outlined text-inverse-primary text-3xl font-light">restaurant</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-extrabold mb-6 text-inverse-on-surface font-headline leading-tight">
            Ready for a Taste <br/> <span className="italic font-serif text-inverse-primary">of Home?</span>
          </h2>
          <p className="text-inverse-on-surface/80 text-lg mb-12 font-body leading-relaxed">
            Join thousands of students and professionals who have already found their perfect tiffin match.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
            <button 
              onClick={() => navigate(constants.route.discovery)}
              className="bg-inverse-on-surface text-inverse-surface px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:scale-105 transition-all duration-300 shadow-xl w-full sm:w-auto"
            >
              Start Matching
            </button>
            <button 
              onClick={() => navigate(constants.route.providerOnboarding)}
              className="bg-white/10 backdrop-blur-md text-inverse-on-surface border border-white/20 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-300 w-full sm:w-auto"
            >
              Become a Provider
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(CTA);
