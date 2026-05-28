import { memo,  useEffect, useState } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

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

const Review = () => {
  const [rating, setRating] = useState(4);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => { injectAssets(); }, []);

  return (
    <div className="bg-[#FFF8F1] font-manrope text-[#1E1B17] min-h-screen antialiased">
      <Header 
        rightAddon={
          <div className="flex items-center gap-6 text-[#8E4E14]">
            <span className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform">notifications</span>
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center cursor-pointer border-2 border-primary/20 border-white">
               <span className="material-symbols-outlined text-primary text-2xl">person</span>
            </div>
          </div>
        }
      />

      <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Editorial Success Message */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
            <span className="material-symbols-outlined text-sm font-black">check_circle</span>
            Order Delivered
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-[#1E1B17]">
            How was your <br />
            <span className="text-primary italic">homemade feast?</span>
          </h1>
          <p className="text-on-surface-variant max-w-lg mx-auto font-medium opacity-80">
            Your feedback helps Mrs. Kapoor's Kitchen maintain their 5-star quality and helps others discover great food.
          </p>
        </div>

        {/* Feedback Card */}
        <div className="relative bg-white rounded-[3rem] shadow-[0_40px_100px_rgba(142,78,20,0.08)] border border-[#8E4E14]/5 overflow-hidden">
          {/* Header Image Strip */}
          <div className="h-2 bg-gradient-to-r from-primary via-secondary to-primary-container"></div>
          
          <div className="p-8 md:p-14 space-y-12">
            {/* Visual Header */}
            <div className="flex flex-col md:flex-row gap-8 items-center border-b border-outline-variant/10 pb-12">
              <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-xl shadow-primary/10 rotate-3">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBo8HPyLVGBwjuow4uzxb4fG2gdkqO99wZ40DjnHh32SOz5xrR4OPZou-2R-ly3mKM79bIDA-9OulcEYeldkbCLG6Al6Azv_Umf9hG9BDHUMcntMZcGpEebv-ceTY_8MNoZo3mbAekbTq_OuxkbRM3OapKFSLRGZQWmUzxtGRzGdLpntRG_5KycQAx3DcK7NoootexkmVz_avXEDsa0qx5sPQl7v5tUgDfGZv0nce7OsnsRAYcKECLV4sQM_tnEQUQRwHNxRH5mdWNf" 
                  alt="Meal"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#8E4E14] mb-1">Your Order #TF-88291</p>
                <h2 className="text-2xl font-black">Traditional Punjabi Thali</h2>
                <p className="text-on-surface-variant font-medium text-sm">Delivered by Local Express • Today, 1:45 PM</p>
              </div>
            </div>

            {/* Stars Selection */}
            <section className="text-center space-y-6">
              <label className="text-xs font-black tracking-[0.2em] uppercase text-[#8E4E14]/60">
                Rate your overall experience
              </label>
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className="p-1 group transition-all"
                  >
                    <span 
                      className={`material-symbols-outlined text-6xl transition-all duration-300 ${
                        star <= (hoverRating || rating) 
                        ? 'text-primary' 
                        : 'text-outline-variant/30'
                      }`}
                      style={{ 
                        fontVariationSettings: star <= (hoverRating || rating) ? "'FILL' 1" : "'FILL' 0",
                        transform: star <= (hoverRating || rating) ? 'scale(1.1)' : 'scale(1)'
                      }}
                    >
                      star
                    </span>
                  </button>
                ))}
              </div>
              <p className="font-black text-primary text-xl tracking-tight">
                {rating === 5 ? 'Perfect!' : rating === 4 ? 'Great!' : rating === 3 ? 'Good' : rating === 2 ? 'Could be better' : 'Poor'}
              </p>
            </section>

            {/* Detailed Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              <section className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/60">Spice Level</label>
                  <span className="text-xs font-bold text-primary">Balanced</span>
                </div>
                <input 
                  type="range" min="1" max="5" defaultValue="3"
                  className="w-full h-1.5 bg-[#F2E8DF] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:rounded-full"
                />
              </section>

              <section className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/60">Oil Content</label>
                  <span className="text-xs font-bold text-primary">Healthy</span>
                </div>
                <input 
                  type="range" min="1" max="5" defaultValue="2"
                  className="w-full h-1.5 bg-[#F2E8DF] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:rounded-full"
                />
              </section>

              <section className="md:col-span-2 space-y-4">
                <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/60">What did you like most?</label>
                <div className="flex flex-wrap gap-2">
                  {['Packaging', 'Flavor', 'Portion Size', 'Freshness', 'Delivery Speed'].map(tag => (
                    <button key={tag} className="px-5 py-2 rounded-full border border-outline-variant/20 text-sm font-bold hover:bg-primary-container/20 hover:border-primary transition-all">
                      {tag}
                    </button>
                  ))}
                </div>
              </section>

              <section className="md:col-span-2 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#8E4E14] text-lg">edit_note</span>
                  <label className="text-xs font-black uppercase tracking-[0.15em] text-[#8E4E14]/60">Share more details (Optional)</label>
                </div>
                <textarea 
                  rows="4"
                  placeholder="Tell us about the texture, spice, or anything else..."
                  className="w-full bg-[#FFF8F1] border-2 border-transparent rounded-[2rem] p-6 focus:border-primary/20 focus:bg-white outline-none transition-all font-medium placeholder:text-on-surface-variant/40"
                />
              </section>
            </div>

            {/* Submit Button */}
            <button className="w-full py-6 bg-primary text-white font-black text-xl rounded-[2rem] shadow-2xl shadow-primary/30 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-4 group">
              Submit My Review
              <span className="material-symbols-outlined font-black group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Community Trust Note */}
        <div className="mt-12 text-center flex items-center justify-center gap-4 text-on-surface-variant/60">
          <div className="h-px w-12 bg-outline-variant/20"></div>
          <span className="text-xs font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            Your review will be public to help the community
          </span>
          <div className="h-px w-12 bg-outline-variant/20"></div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
export default memo(Review);
