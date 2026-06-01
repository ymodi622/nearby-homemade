import { memo, useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import constants from "../../helpers/constants";

const PLANS = [
  {
    id: "veg",
    featured: false,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCf-EPf8UsuNwdkQsCTXDpE9oFs0XC-x6n122LGV9MXrBGwQr6naEBnZ9pVMKwkZ_bDSDE3ZMO_FUoldDGcRcp3jLSB8lnppuuDh0vX2QxZaXchzc6pT8_ABmMnoW1IHcU0S06OTakRWQaKx42xmL_J1OH0K0lHT7NhlpJtyKgI2hiAFTtZ5kekL5zYqScMyzyDrojBCgdRLxhbXJWvnfazvf9xgLtbFRhVBGz9gStxSkDKHU8FZyzK0yLjbdifoIRJQL5UzBm5j9CP",
    name: "Standard Veg Lunch",
    desc: "A balanced meal with 2 rotis, dal, seasonal subzi, rice, and fresh buttermilk.",
    price: "₹180",
    unit: "per meal",
  },
  {
    id: "monthly",
    featured: true,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4WsPlUUvZvgqXLoGHLLgt8pbrjMeCsUzL8pdkEd5prJi0-n_O4D8CI-urO6YMdXN7AMot2nC1-BeaHLrF9k24Qv_NOoxmxmknhLxv0B20plXmr4OEJ3KZlR4gKCrix427iPsg0J2NIfXvgrOQxp6qvmUzgaMTvXyu6MJ2ipFJtjXlsn5BAi7SrVjKv4hg4-RGWMPN1Ezwn4AG7OHXd4nnSbZYE2hW4E5xysIf7D3M-o02woERFk4MSIktr4G5a-JKEo-BqD1PfEsz",
    name: "Monthly Subscription",
    desc: "22 Meals (Lunch or Dinner). Free delivery and one complimentary weekend special treat.",
    price: "₹3,499",
    unit: "monthly billing",
  },
  {
    id: "jain",
    featured: false,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtwlpsFk-QqSsoSSF4mxx8anhkIxI88Fn0RBP-Vt6cuxOy2wtXjWCSezrxvCANRabmMGfMGATvD2B2GP1R7dDK8oHVy7wC-IfoDlRFKpXne-563nb4iuSya7iAhyK4QMjZVGJjE4j37L-wcMWwQJPI2m0Ij7QHm8LRD10Q2mITds04u01to7GVqMwdeKybGnkwWtPWst3OYOPgPEPXZfxobI2osRk6nKdpyzwPGHDPogKoHnHSt3GQ9vOhKeIvhVZlwgYuQqj9sPMN",
    name: "Jain Dinner Plan",
    desc: "Strict Jain preparation without onion, garlic, or root vegetables. Light & Satvik.",
    price: "₹210",
    unit: "per meal",
  },
];

const REVIEWS = [
  {
    initials: "RD",
    name: "Rahul Deshmukh",
    time: "2 days ago",
    stars: 5,
    avatarBg: "bg-primary/20",
    avatarText: "text-primary",
    text: "\"Reminds me exactly of my mom's dal. It's not greasy at all which is so rare for tiffin services. Highly recommended the monthly plan!\"",
  },
  {
    initials: "AK",
    name: "Ananya Kapoor",
    time: "1 week ago",
    stars: 4,
    avatarBg: "bg-secondary/20",
    avatarText: "text-secondary",
    text: '"The Jain dinner plan is a savior for my elderly parents. Very light on the stomach and the packaging is excellent."',
  },
];

const METRICS = [
  { label: "Spice Consistency", filled: 4, total: 5, color: "bg-primary" },
  { label: "Oil Level", filled: 2, total: 5, color: "bg-secondary" },
  { label: "Overall Taste", filled: 5, total: 5, color: "bg-primary" },
];

const ProviderDetail = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(PLANS[1]);
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="bg-surface text-on-surface min-h-screen font-manrope selection:bg-primary/20 selection:text-primary relative flex flex-col">
      {/* Organic Background Texture */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>

      <Header
        navItems={[]}
        rightAddon={
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-outline-variant/20 hover:bg-white transition-colors text-sm font-bold shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back to Feed
          </button>
        }
      />

      <main className="max-w-[1500px] mx-auto w-full px-4 md:px-8 pt-8 pb-32 lg:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 flex-grow relative z-10">
        {/* Left Side: Editorial Storytelling (Scrollable) */}
        <div className="lg:col-span-8 space-y-16 lg:pr-4 animate-[slide-up_0.6s_ease-out_forwards]">
          {/* Hero Section */}
          <section className="relative">
            {/* Full Bleed Image for mobile, large beautiful rounded image for desktop */}
            <div className="w-full h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden relative shadow-lg">
              <img
                className="w-full h-full object-cover"
                alt="Marigold Kitchen"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuANlVBLUtYm5QxPy-q4MmABFo3bNZnPWxVS12y3_obzJhlrQjVqoLH70n8WolljA1caaj3NND4FMyttZw01cAqKltuOjZC-QUh-TzuTk9Puiz83WK8WxyahhNiK3VxLHgNq25pxDdn117c74te109PTcIyGTf1Jpb7RnXOAdkHv0cfu6MwcfQEo1DL9uL64Sl_vsP2ZpKdYdbeD935F_OkiOe4IPXd27eKrSq-_f557YSZGgEXphMGimp8KLcz5cvStjFByWpaqHnGX"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 text-white">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase border border-white/30">
                    Verified Home Kitchen
                  </span>
                  <div className="flex items-center gap-1 bg-primary px-3 py-1.5 rounded-full shadow-lg">
                    <span className="material-symbols-outlined text-white text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="font-bold text-xs">4.8</span>
                  </div>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-3 tracking-tight font-headline">The Marigold Kitchen</h1>
                <div className="flex items-center gap-2 text-white/80 font-medium">
                  <span className="material-symbols-outlined text-lg">location_on</span>
                  <span>JP Nagar 4th Phase, Bangalore</span>
                  <span className="mx-2">•</span>
                  <span>2.4 km away</span>
                </div>
              </div>
            </div>

            {/* Chef's Story */}
            <div className="mt-12 max-w-3xl">
              <h2 className="text-3xl font-black font-headline mb-6 text-primary">Our Philosophy</h2>
              <div className="prose prose-lg text-on-surface-variant font-body leading-relaxed">
                <p className="mb-6 text-xl text-on-surface font-medium">
                  "Food is the ultimate medicine. We believe that what you eat every day shapes your health, mood, and life."
                </p>
                <p>
                  Founded by Mrs. Anjali Rao, The Marigold Kitchen uses only cold-pressed oils, hand-ground masalas, and zero preservatives. Every
                  meal is a tribute to traditional recipes passed down through three generations, prepared with the exact same care as for our own
                  family.
                </p>
              </div>

              {/* Badges/Highlights */}
              <div className="flex flex-wrap gap-4 mt-8">
                {[
                  { icon: "eco", text: "100% Organic Spices" },
                  { icon: "local_fire_department", text: "Low Oil Content" },
                  { icon: "restaurant_menu", text: "Daily Changing Menu" },
                ].map((badge) => (
                  <div
                    key={badge.text}
                    className="flex items-center gap-2 bg-surface-container/50 border border-outline-variant/20 px-4 py-2 rounded-xl"
                  >
                    <span className="material-symbols-outlined text-secondary">{badge.icon}</span>
                    <span className="text-xs font-bold">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Menu / Subscription Plans */}
          <section className="pt-8 border-t border-outline-variant/20">
            <h2 className="text-3xl font-black font-headline mb-2">Select a Plan</h2>
            <p className="text-on-surface-variant mb-8 font-body">Choose the rhythm that suits your lifestyle.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan)}
                  className={`relative rounded-[2rem] p-6 cursor-pointer transition-all duration-300 border-2 overflow-hidden group
                    ${
                      selectedPlan?.id === plan.id
                        ? "bg-primary/5 border-primary shadow-[0_10px_30px_rgba(142,78,20,0.1)]"
                        : "bg-white border-outline-variant/10 hover:border-primary/30 hover:shadow-lg"
                    }
                  `}
                >
                  {/* Selection Indicator */}
                  <div
                    className={`absolute top-6 right-6 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors z-10
                    ${selectedPlan?.id === plan.id ? "border-primary bg-primary" : "border-outline-variant/30 bg-white"}
                  `}
                  >
                    {selectedPlan?.id === plan.id && <span className="material-symbols-outlined text-white text-[14px] font-black">check</span>}
                  </div>

                  {plan.featured && (
                    <div className="absolute top-0 left-0 bg-secondary text-white px-4 py-1.5 rounded-br-2xl text-[10px] font-black uppercase tracking-widest shadow-sm z-10">
                      Most Popular
                    </div>
                  )}

                  <div className="h-40 mb-6 rounded-2xl overflow-hidden relative">
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      alt={plan.name}
                      src={plan.img}
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                  </div>

                  <h4 className="text-xl font-bold font-headline mb-2 pr-8">{plan.name}</h4>
                  <p className="text-sm text-on-surface-variant mb-6 line-clamp-2 font-body">{plan.desc}</p>

                  <div className="mt-auto">
                    <span className="text-2xl font-black font-headline text-on-surface">{plan.price}</span>
                    <span className="text-xs text-on-surface-variant font-body ml-1">{plan.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Reviews & Trust */}
          <section className="pt-8 border-t border-outline-variant/20">
            <h2 className="text-3xl font-black font-headline mb-10">Kitchen Standards</h2>

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {METRICS.map((m) => (
                <div key={m.label} className="bg-surface-container-lowest p-6 rounded-[1.5rem] border border-outline-variant/10 text-center">
                  <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-widest block mb-4">{m.label}</span>
                  <div className="flex justify-center gap-1.5 mb-3">
                    {Array.from({ length: m.total }).map((_, i) => (
                      <div key={i} className={`h-2 w-full rounded-full transition-colors ${i < m.filled ? m.color : "bg-outline-variant/20"}`} />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-on-surface">
                    {m.filled}/{m.total}
                  </span>
                </div>
              ))}
            </div>

            {/* Review Cards */}
            <div className="space-y-6">
              {REVIEWS.map((r) => (
                <div key={r.name} className="bg-white p-8 rounded-[2rem] border border-outline-variant/10 shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-4 items-center">
                      <div className={`w-12 h-12 rounded-[1rem] ${r.avatarBg} flex items-center justify-center font-black ${r.avatarText}`}>
                        {r.initials}
                      </div>
                      <div>
                        <h5 className="font-bold text-on-surface">{r.name}</h5>
                        <span className="text-xs text-on-surface-variant">{r.time}</span>
                      </div>
                    </div>
                    <div className="flex gap-0.5 bg-primary/5 px-2 py-1 rounded-lg">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="material-symbols-outlined text-primary text-[14px]"
                          style={{ fontVariationSettings: i < r.stars ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-on-surface-variant italic font-body text-lg leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>

            <button className="mt-8 text-primary font-bold hover:underline flex items-center gap-1">
              Read all 124 reviews <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </section>
        </div>

        {/* Right Side: Sticky "My Selection" Receipt (Desktop) */}
        <aside className="hidden lg:block lg:col-span-4">
          <div className="sticky top-24">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-[0_30px_60px_rgba(142,78,20,0.06)] border border-white overflow-hidden relative">
              {/* Warm accent glow */}
              <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[60px] pointer-events-none"></div>

              <div className="p-8 relative z-10 border-b border-outline-variant/10">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary block mb-2">My Selection</span>
                <h3 className="text-2xl font-black font-headline">Order Summary</h3>
              </div>

              <div className="p-8 space-y-8 relative z-10">
                {selectedPlan ? (
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow-inner">
                      <img className="w-full h-full object-cover" alt="subscription" src={selectedPlan.img} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-on-surface leading-tight pr-2">{selectedPlan.name}</span>
                        <span className="font-black text-primary whitespace-nowrap">{selectedPlan.price}</span>
                      </div>
                      <span className="text-xs text-on-surface-variant capitalize">{selectedPlan.unit}</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 border-2 border-dashed border-outline-variant/30 rounded-2xl text-center text-on-surface-variant text-sm font-medium">
                    Please select a plan from the left to continue.
                  </div>
                )}

                {selectedPlan && (
                  <div className="space-y-4 pt-6 border-t border-outline-variant/10">
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">Subtotal</span>
                      <span className="font-bold text-on-surface">{selectedPlan.price}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">Packaging & Delivery</span>
                      <span className="text-secondary font-bold bg-secondary/10 px-2 py-0.5 rounded-md">FREE</span>
                    </div>
                    <div className="flex justify-between pt-4 mt-2 border-t border-outline-variant/10">
                      <span className="text-xl font-black">Total</span>
                      <span className="text-xl font-black text-primary">{selectedPlan.price}</span>
                    </div>
                  </div>
                )}

                <button
                  disabled={!selectedPlan}
                  onClick={() => navigate(constants.route.checkout)}
                  className="w-full bg-primary py-5 rounded-[1.5rem] text-white font-black text-lg shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  Checkout
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-on-surface-variant uppercase tracking-widest font-black">
                  <span className="material-symbols-outlined text-[14px]">lock</span>
                  Secure Checkout
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Bottom-Sheet trigger */}
        {selectedPlan && (
          <div className="lg:hidden fixed bottom-0 left-0 w-full p-4 z-50 animate-[slide-up_0.3s_ease-out_forwards]">
            <div className="bg-white/90 backdrop-blur-xl p-4 rounded-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] border border-white flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant">Total</p>
                <p className="text-xl font-black text-primary">{selectedPlan.price}</p>
              </div>
              <button
                onClick={() => navigate(constants.route.checkout)}
                className="bg-primary text-white px-8 py-4 rounded-[1.5rem] font-black shadow-lg shadow-primary/20 active:scale-95 transition-transform"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </main>

      <div className="relative z-10 pb-20 lg:pb-0">
        <Footer />
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default memo(ProviderDetail);
