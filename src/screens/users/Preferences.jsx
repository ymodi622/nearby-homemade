import { memo,  useEffect, useState } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";

function injectAssets() {
  if (!document.getElementById('manrope-font')) {
    const l = document.createElement('link');
    l.id = 'manrope-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap';
    document.head.appendChild(l);
  }
  if (!document.getElementById('material-icons')) {
    const l = document.createElement('link');
    l.id = 'material-icons'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap';
    document.head.appendChild(l);
  }
}

const Preferences = () => {
  const [mealType, setMealType] = useState('both');
  const [spiceLevel, setSpiceLevel] = useState('medium');
  const [oilLevel, setOilLevel] = useState('medium');
  const [foodType, setFoodType] = useState('veg');
  const [budget, setBudget] = useState({ min: 100, max: 500 });
  const navigate = useNavigate();

  useEffect(() => { injectAssets(); }, []);

  return (
    <div className="bg-[#FFF8F1] font-manrope text-[#1E1B17] min-h-screen antialiased flex flex-col">
      <Header 
        rightAddon={
          <div className="flex items-center gap-6 text-[#8E4E14]">
            <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform">notifications</span>
            <div 
              onClick={() => navigate(constants.route.userProfile)}
              className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center cursor-pointer border-2 border-white shadow-sm hover:border-primary/30 transition-all"
            >
               <span className="material-symbols-outlined text-primary text-xl">person</span>
            </div>
          </div>
        }
      />

      <main className="flex-grow max-w-5xl mx-auto w-full px-6 py-12 md:py-20">
        {/* Editorial Header */}
        <div className="text-center mb-16 md:mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
            <span className="material-symbols-outlined text-sm font-black">tune</span>
            Personalize Your Experience
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9] text-[#1E1B17]">
              Tailor your <br />
              <span className="text-primary italic">culinary journey.</span>
            </h1>
            <p className="text-on-surface-variant max-w-xl mx-auto font-medium text-lg opacity-70 leading-relaxed">
              Set your preferences once and let us find the perfect home kitchens that match your unique taste and budget.
            </p>
          </div>
        </div>

        {/* Preference Form */}
        <div className="bg-white rounded-[3.5rem] shadow-[0_40px_100px_rgba(142,78,20,0.06)] border border-[#8E4E14]/5 overflow-hidden">
          <div className="h-3 bg-primary"></div>
          
          <div className="p-8 md:p-20 space-y-20">
            
            {/* Budget Range Section */}
            <section className="space-y-10 group">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-[0.25em] uppercase text-[#8E4E14]/40">Step 01</label>
                  <h3 className="text-2xl font-black">Define Your Budget</h3>
                </div>
                <div className="bg-primary/5 px-6 py-3 rounded-2xl">
                  <span className="text-primary font-black text-2xl tracking-tighter">₹{budget.min} — ₹{budget.max}</span>
                  <span className="text-[10px] uppercase font-bold text-primary/60 ml-2">Per Meal</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-5">
                  <div className="flex justify-between items-center">
                    <p className="text-[11px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">Min Budget</p>
                    <span className="text-xs font-bold text-primary">₹{budget.min}</span>
                  </div>
                  <input 
                    type="range" min="50" max="300" step="10" 
                    value={budget.min} 
                    onChange={(e) => setBudget({...budget, min: parseInt(e.target.value)})}
                    className="w-full h-2 bg-[#F2E8DF] rounded-full appearance-none cursor-pointer accent-primary"
                  />
                </div>
                <div className="space-y-5">
                  <div className="flex justify-between items-center">
                    <p className="text-[11px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">Max Budget</p>
                    <span className="text-xs font-bold text-primary">₹{budget.max}</span>
                  </div>
                  <input 
                    type="range" min="300" max="1000" step="50" 
                    value={budget.max} 
                    onChange={(e) => setBudget({...budget, max: parseInt(e.target.value)})}
                    className="w-full h-2 bg-[#F2E8DF] rounded-full appearance-none cursor-pointer accent-primary"
                  />
                </div>
              </div>
            </section>

            {/* Main Preferences Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-20">
              
              {/* Meal Type */}
              <section className="space-y-8">
                <div className="space-y-2">
                   <label className="text-xs font-black tracking-[0.25em] uppercase text-[#8E4E14]/40">Step 02</label>
                   <h3 className="text-xl font-black">Meal Timing</h3>
                </div>
                <div className="flex bg-[#FFF8F1] p-2 rounded-2xl gap-1">
                  {['lunch', 'dinner', 'both'].map((type) => (
                    <button 
                      key={type}
                      onClick={() => setMealType(type)}
                      className={`flex-1 py-4 rounded-xl text-sm font-black transition-all capitalize tracking-tight ${
                        mealType === type 
                        ? 'bg-white shadow-lg shadow-primary/10 text-primary scale-[1.02]' 
                        : 'text-on-surface-variant hover:text-primary opacity-60 hover:opacity-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </section>

              {/* Food Type */}
              <section className="space-y-8">
                <div className="space-y-2">
                   <label className="text-xs font-black tracking-[0.25em] uppercase text-[#8E4E14]/40">Step 03</label>
                   <h3 className="text-xl font-black">Dietary Vibe</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {['veg', 'non-veg', 'jain'].map((type) => (
                    <button 
                      key={type}
                      onClick={() => setFoodType(type)}
                      className={`px-8 py-3.5 rounded-full text-sm font-black tracking-tight border-2 transition-all capitalize shadow-sm ${
                        foodType === type 
                        ? 'bg-primary border-primary text-white shadow-primary/20 scale-105' 
                        : 'bg-white border-outline-variant/10 text-on-surface-variant hover:border-primary/30'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </section>

              {/* Spice Level */}
              <section className="space-y-8">
                <div className="space-y-2">
                   <label className="text-xs font-black tracking-[0.25em] uppercase text-[#8E4E14]/40">Step 04</label>
                   <h3 className="text-xl font-black">Spice Tolerance</h3>
                </div>
                <div className="flex gap-4">
                  {['mild', 'medium', 'spicy'].map((level) => (
                    <button 
                      key={level}
                      onClick={() => setSpiceLevel(level)}
                      className={`flex-1 flex flex-col items-center gap-4 p-6 rounded-[2rem] border-2 transition-all group ${
                        spiceLevel === level 
                        ? 'bg-primary/5 border-primary shadow-xl shadow-primary/5' 
                        : 'bg-white border-[#F2E8DF] hover:border-primary/20'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                        spiceLevel === level ? 'bg-primary text-white rotate-6' : 'bg-[#FFF8F1] text-on-surface-variant/40'
                      }`}>
                         <span className="material-symbols-outlined text-2xl font-black">
                           {level === 'mild' ? 'eco' : level === 'medium' ? 'local_fire_department' : 'fireplace'}
                         </span>
                      </div>
                      <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all ${spiceLevel === level ? 'text-primary' : 'text-on-surface-variant opacity-60'}`}>
                        {level}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Oil Level */}
              <section className="space-y-8">
                <div className="space-y-2">
                   <label className="text-xs font-black tracking-[0.25em] uppercase text-[#8E4E14]/40">Step 05</label>
                   <h3 className="text-xl font-black">Oil Intensity</h3>
                </div>
                <div className="flex gap-4">
                  {['low', 'medium', 'high'].map((level) => (
                    <button 
                      key={level}
                      onClick={() => setOilLevel(level)}
                      className={`flex-1 flex flex-col items-center gap-4 p-6 rounded-[2rem] border-2 transition-all ${
                        oilLevel === level 
                        ? 'bg-secondary/5 border-secondary shadow-xl shadow-secondary/5' 
                        : 'bg-white border-[#F2E8DF] hover:border-secondary/20'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                        oilLevel === level ? 'bg-secondary text-white -rotate-6' : 'bg-[#FFF8F1] text-on-surface-variant/40'
                      }`}>
                         <span className="material-symbols-outlined text-2xl font-black">
                           {level === 'low' ? 'opacity' : level === 'medium' ? 'water_drop' : 'waves'}
                         </span>
                      </div>
                      <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${oilLevel === level ? 'text-secondary' : 'text-on-surface-variant opacity-60'}`}>
                        {level}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* Save Section */}
            <div className="pt-20 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-[1.5rem] bg-[#FFF8F1] flex items-center justify-center text-primary group-hover:rotate-12 transition-all shadow-sm">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
                </div>
                <div>
                  <p className="text-[10px] font-black tracking-[0.25em] text-[#8E4E14]/40 uppercase mb-1">Account History</p>
                  <p className="font-black text-lg">Member since May 2024</p>
                </div>
              </div>
              <button className="w-full md:w-auto px-16 py-6 bg-primary text-white font-black text-xl rounded-3xl shadow-[0_25px_50px_rgba(244,162,97,0.3)] hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-4">
                Save & Continue
                <span className="material-symbols-outlined font-black">rocket_launch</span>
              </button>
            </div>
          </div>
        </div>

        {/* Status indicator */}
        <div className="mt-12 flex items-center justify-center gap-3 text-on-surface-variant/40 font-bold text-xs uppercase tracking-widest">
           <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
           Live Update Enabled
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default memo(Preferences);
