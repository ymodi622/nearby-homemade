import { memo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { injectAssets } from '../../helpers/injectAssets';
import constants from '../../helpers/constants';
import MEDIA from '../../helpers/media';

const PLANS = [
  {
    id: "veg",
    featured: false,
    img: MEDIA.THALI_NORTH,
    name: 'Standard Veg Lunch',
    desc: 'A balanced meal with 2 rotis, dal, seasonal subzi, rice, and fresh buttermilk.',
    price: '₹180',
    unit: 'per meal',
    mealType: 'Lunch',
    spiceLevel: 'Medium',
    oilLevel: 'Low',
    cuisineType: 'North Indian',
    tags: ['Pure Veg', 'Low Oil'],
  },
  {
    id: "monthly",
    featured: true,
    img: MEDIA.THALI_GUJARATI,
    name: 'Monthly Subscription',
    desc: '22 Meals (Lunch or Dinner). Free delivery and one complimentary weekend special treat.',
    price: '₹3,499',
    unit: 'monthly billing',
    mealType: 'Both',
    spiceLevel: 'Mild',
    oilLevel: 'Minimal',
    cuisineType: 'Mixed',
    tags: ['Free Delivery', 'High Protein', 'Best Value'],
  },
  {
    id: "jain",
    featured: false,
    img: MEDIA.THALI_JAIN,
    name: 'Jain Dinner Plan',
    desc: 'Strict Jain preparation without onion, garlic, or root vegetables. Light & Satvik.',
    price: '₹210',
    unit: 'per meal',
    mealType: 'Dinner',
    spiceLevel: 'Mild',
    oilLevel: 'Minimal',
    cuisineType: 'Jain',
    tags: ['Jain Food', 'No Onion-Garlic', 'Pure Veg'],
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
  useEffect(() => { injectAssets(); }, []);

  return (
    <div className="bg-surface text-on-surface">
      <Header
        rightAddon={
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-surface-container/50 px-4 py-2 rounded-full text-xs font-semibold text-on-surface-variant border border-outline-variant/10">
              <span className="material-symbols-outlined text-primary text-sm">location_on</span>
              <span>JP Nagar, Bangalore</span>
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
              <div className="text-right hidden sm:block">
                <p className="text-[11px] font-bold text-on-surface">Hi, Arjun</p>
              </div>
              <div
                onClick={() => navigate(constants.route.userProfile)}
                className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors"
              >
                <img
                  className="w-full h-full object-cover"
                  alt="User avatar"
                  src={MEDIA.AVATAR_USER}
                />
              </div>
            </div>
          </div>
        }
      />

      <main className="max-w-7xl mx-auto px-8 py-12 space-y-16">

        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-[2rem] bg-surface-container-low p-8 md:p-12">
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase flex items-center gap-2">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                Verified Home Kitchen
              </span>
              <div className="flex items-center gap-1 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
                <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="font-bold text-sm">4.8</span>
                <span className="text-on-surface-variant text-xs">(124 reviews)</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-on-surface mb-4 tracking-tight leading-none">
              The Marigold Kitchen
            </h1>
            <div className="flex items-center gap-2 text-on-surface-variant mb-8 font-medium">
              <span className="material-symbols-outlined">location_on</span>
              <span>JP Nagar 4th Phase, Bangalore</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">About Our Philosophy</h3>
                <p className="text-on-surface-variant leading-relaxed text-lg">
                  Founded by Mrs. Anjali Rao, we believe that food is the ultimate medicine. Our kitchen uses only
                  cold-pressed oils, hand-ground masalas, and zero preservatives. Every meal is a tribute to traditional
                  recipes passed down through three generations, prepared with the same care as for our own family.
                </p>
              </div>
              <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-2xl rotate-2">
                <img
                  className="w-full h-full object-cover"
                  alt="Marigold Kitchen interior"
                  src={MEDIA.KITCHEN_INTERIOR}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Subscription Plans — click → PlanDescription */}
        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black mb-2">Subscription Plans</h2>
              <p className="text-on-surface-variant">Choose the rhythm that suits your lifestyle.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan) =>
              plan.featured ? (
                <div
                  key={plan.id}
                  onClick={() => navigate(`/plan/${plan.id}`, { state: { plan } })}
                  className="bg-primary text-on-primary p-6 rounded-[2rem] shadow-xl relative overflow-hidden group cursor-pointer hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    Best Value
                  </div>
                  <div className="h-40 mb-6 rounded-2xl overflow-hidden bg-white/10">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" alt={plan.name} src={plan.img} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                  <p className="text-sm text-on-primary/80 mb-6 line-clamp-2">{plan.desc}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-2xl font-black">{plan.price}</span>
                      <span className="text-xs text-on-primary/70 block">{plan.unit}</span>
                    </div>
                    <div className="bg-white text-primary px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1">
                      View Plan
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  key={plan.id}
                  onClick={() => navigate(`/plan/${plan.id}`, { state: { plan } })}
                  className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-outline-variant/10 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  <div className="h-40 mb-6 rounded-2xl overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={plan.name} src={plan.img} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                  <p className="text-sm text-on-surface-variant mb-6 line-clamp-2">{plan.desc}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-2xl font-black">{plan.price}</span>
                      <span className="text-xs text-on-surface-variant block">{plan.unit}</span>
                    </div>
                    <div className="bg-surface-container-high text-on-surface px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1 group-hover:bg-primary group-hover:text-white transition-all">
                      View Plan
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* Reviews & Trust */}
        <section className="bg-surface-container-low rounded-[2rem] p-10">
          <h2 className="text-3xl font-black mb-8">Performance & Trust</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-b border-outline-variant/20 pb-12">
            {METRICS.map((m) => (
              <div key={m.label} className="text-center space-y-2">
                <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest block">{m.label}</span>
                <div className="flex justify-center gap-1">
                  {Array.from({ length: m.total }).map((_, i) => (
                    <div key={i} className={`h-1.5 w-8 rounded-full ${i < m.filled ? m.color : 'bg-outline-variant/30'}`} />
                  ))}
                </div>
                <span className="text-xl font-bold">{m.value}</span>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            {REVIEWS.map((r) => (
              <div key={r.name} className="bg-surface p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-3 items-center">
                    <div className={`w-10 h-10 rounded-full ${r.avatarBg} flex items-center justify-center font-bold ${r.avatarText}`}>
                      {r.initials}
                    </div>
                    <div>
                      <h5 className="font-bold">{r.name}</h5>
                      <span className="text-xs text-on-surface-variant">{r.time}</span>
                    </div>
                  </div>
                  <div className="flex text-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: i < r.stars ? "'FILL' 1" : "'FILL' 0" }}>
                        star
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-on-surface-variant italic">{r.text}</p>
              </div>
            ))}
          </div>
        </section>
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
