import { memo, useState } from "react";

import { useNavigate } from "react-router-dom";

import { SmallCard, MediumCard, LargeCard } from "../../components/common/TiffinCards";
import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import constants from "../../helpers/constants";
import MEDIA from "../../helpers/media";

// ─── Data ────────────────────────────────────────────────────────────────────

const RELATED_WORDS = ["Pure Veg", "Jain", "Satvik", "North Indian", "Gujarati", "High-Protein"];

const RECOMMENDED = [
  {
    id: 1,
    match: "98%",
    img: MEDIA.THALI_NORTH,
    name: "Mom's Heritage Kitchen",
    rating: "4.9",
    desc: "Authentic North Indian tiffins focusing on low-sodium and cold-pressed oils. Perfect for daily wellness.",
    tags: [
      { label: "PURE VEG", color: "text-secondary bg-secondary/10 border border-secondary/20" },
      { label: "LOW OIL", color: "text-primary bg-primary/10 border border-primary/20" },
    ],
    price: "₹120",
  },
  {
    id: 2,
    match: "95%",
    img: MEDIA.THALI_PROTEIN,
    name: "Sattvik Protein Kitchen",
    rating: "4.7",
    desc: "High-protein, balanced home-cooked tiffins with paneer, sprouts, and multigrain rotis for working professionals.",
    tags: [
      { label: "HIGH PROTEIN", color: "text-secondary bg-secondary/10 border border-secondary/20" },
      { label: "DIABETIC FRIENDLY", color: "text-primary bg-primary/10 border border-primary/20" },
    ],
    price: "₹160",
  },
];

const NEARBY = [
  {
    id: 1,
    img: MEDIA.THALI_GUJARATI,
    dist: "2.4 km",
    badge: { label: "FSSAI Verified", color: "bg-secondary text-white" },
    name: "Annapurna Meals",
    rating: "4.8",
    cuisine: "Homestyle Gujarati • ₹₹",
    type: "Home Kitchen",
    price: "₹110",
  },
  {
    id: 2,
    img: MEDIA.THALI_JAIN,
    dist: "0.8 km",
    badge: { label: "New", color: "bg-primary-container text-primary border border-primary/20" },
    name: "Shreeji Satvik Rasoi",
    rating: "4.7",
    cuisine: "Jain & Satvik • ₹₹",
    type: "Home Kitchen",
    price: "₹130",
  },
  {
    id: 3,
    img: MEDIA.THALI_SOUTH,
    dist: "3.1 km",
    badge: { label: "FSSAI Verified", color: "bg-secondary text-white" },
    name: "South Coast Tiffin",
    rating: "4.9",
    cuisine: "South Indian • ₹",
    type: "Home Kitchen",
    price: "₹95",
  },
  {
    id: 4,
    img: MEDIA.THALI_NORTH,
    dist: "1.5 km",
    badge: { label: "3-Day Trial", color: "bg-primary text-white" },
    name: "Deshmukh Ghar-ka-Khana",
    rating: "4.6",
    cuisine: "Maharashtrian • ₹₹",
    type: "Home Kitchen",
    price: "₹125",
  },
];

const TOP_RATED = [
  {
    id: 1,
    img: MEDIA.THALI_GUJARATI,
    name: "Meera Aunty's Rasoi",
    rating: "5.0",
    reviews: "420+",
    quote: '"Soft phulkas and zero-oil dal tadka—feels just like home!"',
  },
  {
    id: 2,
    img: MEDIA.THALI_SOUTH,
    name: "Lakshmi Home Tiffins",
    rating: "4.9",
    reviews: "1.2k",
    quote: '"Always on time before 1 PM with authentic homemade sambar."',
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────

const Discovery = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface min-h-screen font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex flex-col">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <Header
        navItems={[]}
        rightAddon={
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-surface-container/50 px-5 py-2.5 rounded-full text-xs font-bold text-on-surface border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
              <span>Downtown, San Francisco</span>
              <span className="material-symbols-outlined text-[14px] text-on-surface-variant ml-1">expand_more</span>
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
              <div className="text-right hidden sm:block">
                <p className="text-[11px] font-black uppercase tracking-widest text-primary">Hi, Arjun</p>
                <p className="text-[10px] text-on-surface-variant font-bold">Foodie</p>
              </div>
              <div
                onClick={() => navigate(constants.route.dashboard)}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors shadow-sm"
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

      <main className="max-w-screen-2xl mx-auto px-6 md:px-8 pt-10 pb-24">

        <section className="mb-14 max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-8 text-on-surface">
            Find the perfect homemade meal
          </h1>
          <div className="bg-surface-container-lowest rounded-[2rem] shadow-xl shadow-surface-container-high/40 flex items-center gap-3 border border-outline-variant/10 p-2">
            <div className="flex-grow flex items-center px-4 gap-3">
              <span className="material-symbols-outlined text-on-surface-variant text-xl shrink-0">search</span>
              <input
                className="w-full bg-transparent border-none outline-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/40 py-4 font-semibold text-base"
                placeholder="Search providers, cuisines or dishes…"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl font-black text-sm active:scale-95 transition-all shadow-lg shadow-primary/20 flex items-center gap-2 shrink-0">
              <span className="material-symbols-outlined text-lg">search</span>
              Search
            </button>
          </div>

          {/* Trending chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-wider mr-1">Trending:</span>
            {RELATED_WORDS.map((word) => (
              <button
                key={word}
                onClick={() => setSearch(word)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  search === word
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-surface-container border-outline-variant/10 text-on-surface-variant hover:border-primary/30 hover:text-primary'
                }`}
              >
                {word}
              </button>
            ))}
          </div>
        </section>

        {/* Curated Editorial Section (Medium Cards) */}
        <section className="mb-20 animate-[slide-up_0.6s_ease-out_forwards]">
          <div className="flex justify-between items-end mb-10 pb-4 border-b border-outline-variant/20">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-on-surface">Curated for you</h2>
              <p className="text-on-surface-variant text-sm font-medium mt-1">
                Based on your health profile and preferences.
              </p>
            </div>
            <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-secondary flex items-center gap-1 transition-colors hover:underline bg-primary/5 px-4 py-2 rounded-full">
              View Collection
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {RECOMMENDED.map((item) => (
              <MediumCard
                key={item.id}
                id={item.id}
                img={item.img}
                name={item.name}
                rating={item.rating}
                desc={item.desc}
                match={item.match}
                tags={item.tags}
                price={item.price}
              />
            ))}
          </div>
        </section>

        {/* Asymmetrical Bento Feed (Combination of Nearby and Top Rated) */}
        <section className="mb-20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black tracking-tight text-on-surface">Nearby Tiffins</h2>
            <div className="h-px flex-grow mx-8 bg-outline-variant/10 hidden md:block" />
            <button className="text-on-surface-variant hover:text-primary flex items-center gap-1.5 transition-colors">
              <span className="material-symbols-outlined text-lg">filter_list</span>
              <span className="text-xs font-bold">Sort & Filter</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Top Rated Hero - Span 8 columns */}
            <div className="md:col-span-8 bg-secondary/10 rounded-[3rem] p-10 md:p-12 relative overflow-hidden border border-secondary/20 shadow-inner group">
              <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-secondary/20 blur-3xl pointer-events-none transition-transform duration-1000 group-hover:scale-150" />
              <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-surface-container-lowest/80 to-transparent pointer-events-none" />

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="mb-12">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary bg-white/50 backdrop-blur-md px-3 py-1.5 rounded-full inline-block mb-6 shadow-sm border border-secondary/10">
                    Community Spotlight
                  </span>
                  <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-on-surface leading-tight font-headline max-w-lg">
                    The High-Rate Heroes of San Francisco
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {TOP_RATED.map((item) => (
                    <LargeCard
                      key={item.id}
                      id={item.id}
                      img={item.img}
                      name={item.name}
                      rating={item.rating}
                      reviews={item.reviews}
                      quote={item.quote}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Span 4 columns (Stacked Small Cards) */}
            <div className="md:col-span-4 flex flex-col gap-6">
              {NEARBY.slice(0, 2).map((item) => (
                <div key={item.id} className="flex-1">
                  <SmallCard
                    id={item.id}
                    img={item.img}
                    name={item.name}
                    rating={item.rating}
                    cuisine={item.cuisine}
                    dist={item.dist}
                    price={item.price}
                    type={item.type}
                    badge={item.badge}
                  />
                </div>
              ))}
            </div>

            {/* Bottom Row - Span 12 columns (More Small Cards) */}
            {NEARBY.slice(2).map((item) => (
              <div key={item.id} className="md:col-span-3">
                <SmallCard
                  id={item.id}
                  img={item.img}
                  name={item.name}
                  rating={item.rating}
                  cuisine={item.cuisine}
                  dist={item.dist}
                  price={item.price}
                  type={item.type}
                  badge={item.badge}
                />
              </div>
            ))}

            <div className="md:col-span-6 bg-primary-container/20 rounded-[2rem] border border-primary/20 flex flex-col items-center justify-center p-10 text-center hover:bg-primary-container/30 transition-colors cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">restaurant</span>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2">Explore 40+ more kitchens</h3>
              <p className="text-sm text-on-surface-variant">Expand your search radius to discover more.</p>
            </div>
          </div>
        </section>
      </main>

      <div className="relative z-10 mt-auto">
        <Footer />
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default memo(Discovery);
