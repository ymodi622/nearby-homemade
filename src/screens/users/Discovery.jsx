import { memo, useState } from "react";

import { useNavigate } from "react-router-dom";

import { SmallCard, MediumCard, LargeCard } from "../../components/common/TiffinCards";
import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import constants from "../../helpers/constants";

// ─── Data ────────────────────────────────────────────────────────────────────

const RELATED_WORDS = ["Thali", "Healthy", "Home Kitchen", "Vegan", "North Indian", "Keto"];

const RECOMMENDED = [
  {
    id: 1,
    match: "98%",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAphMePtyFPDSz-GiwgYtug0pmPl-HrSArRxzn992YzIMJYL4FhjNX0crMnlvYu6bmCgOolMDKb5gptUbyUpChUqN0Rkb43f1d20OH_3vvkJc0vLt0A1FGgSh9x1FQ68Bcvr9VrPP8jQQfnM5Rnav_y3yoPLp6DwE4tS112qHv9_3PrAMc9qAWfgJYZHlbIsjMhYAdJrGc7KapNJDLxu91PrOR8D9TibIT9SwlgMIYuEAkohu5Z9ngtHi8Aj75LJjN4SZ5fJguItHt4",
    name: "Mom's Heritage Kitchen",
    rating: "4.9",
    desc: "Authentic North Indian tiffins focusing on low-sodium and cold-pressed oils. Perfect for daily wellness.",
    tags: [
      { label: "VEGAN OPTIONS", color: "text-secondary bg-secondary/10 border border-secondary/20" },
      { label: "ZERO SUGAR", color: "text-primary bg-primary/10 border border-primary/20" },
    ],
    price: "$12.50",
  },
  {
    id: 2,
    match: "95%",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWRoXFOedbmDxKy0yKvzcrQIIrk-NcisLrlntEZhpoJf3xMDicG15yHtqc1KhjSLddVo3CX8qQo0pFc2YIowfKN2NgOObN_MPNXuLRwF8eI--vz298CmvsN_7H9mlpfEas6yityDbcvDcYylw0pFOCdqPQHlmJ5Z0XM6kaBSI48HV7nH-np_IyHfxEGLHK6uuLAoeNMCl-u09_ua1oyundh6enfE3TvySmrSv9ht57y-Lnjlm293OAXfOYLp14-wZp3qsoXVB6VBpi",
    name: "The Green Bowl Project",
    rating: "4.7",
    desc: "High-protein, macro-balanced tiffins designed by nutritionists. Ideal for your fitness goals.",
    tags: [
      { label: "HIGH PROTEIN", color: "text-secondary bg-secondary/10 border border-secondary/20" },
      { label: "KETO FRIENDLY", color: "text-primary bg-primary/10 border border-primary/20" },
    ],
    price: "$14.00",
  },
];

const NEARBY = [
  {
    id: 1,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJUOs2Qn7-5uJMmgJl_eNox0XXzGsBovCqUERWX4Y6_6UHeYxRJTqxPrFPyqQE-V5bmUgLPeF4YbTFMjJl5--1hXwZprzbPMDtJa300oRa37YjaAfrG4_TM-CIFAONapVpCwDI_0xHZJslkf6FTfvrAOI1KfbLtd4yjrG3mbk0mWXL7r5fiWSYOsOTks2K-EQH15BRUay-rqwAzK-A9gg6VxKbS-7Hy76u7iPJj1DFaHrjMy3bKxEAaoYSCOimSFIYy7kNIE83_CHF",
    dist: "2.4 km",
    badge: { label: "Verified", color: "bg-secondary text-white" },
    name: "Annapurna Meals",
    rating: "4.8",
    cuisine: "Homestyle Gujarati • $",
    type: "Home Kitchen",
    price: "$10.00",
  },
  {
    id: 2,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlvmlIackYl9jmY3DESzXdw6xXLRjdTSodHR5rBXfYs6GAf7x_zpBdKM4fDFCqJyWjjpjylfdEfx_EcGEnyEn_PzdN0MMfzTAx7GkFz_hU0__QLbMAHEHG_qwFdcnY3NgWhExmzwGjmIhiKhQtf9jNvIzFnTKgZdjsZUZCszzd8u_M-2x3mnwghFeclk0GRWqTpv6E36pTYxne92WR-U2Q_TQDoD7nuY6LWtX9T8A9Ho7JO0YsYjVxbrb_HL8S_uEEI4kSz9bRojcG",
    dist: "0.8 km",
    badge: { label: "New", color: "bg-primary-container text-primary border border-primary/20" },
    name: "Royal Biryani Hub",
    rating: "4.5",
    cuisine: "Hyderabadi • $$",
    type: "Commercial",
    price: "$15.00",
  },
  {
    id: 3,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCT07D80P_eNz_eDD6Ijy9UgTumImWBcrYfhpFr4J0JNIPpdFxoMWRyvfbBmGUvaxMWpn7iwPL3u8F6KlEDMSpME2YKxyqWVL6roZJkCc_T3NLufQEsuSBmJR35lul6AR5hFJRoNk6Z_WA5fxt8wy7C8AxPSh-DKioylTR55H_QNRt8Tbad9jQGcsg-PYacOAbq-knn2u0bJ8_o3EdyegM7QIJERV3Kq9KMGV8QW1D8euQxNd0t-qoBP89ASjEZBR98f08cyUUbrhap",
    dist: "3.1 km",
    badge: { label: "Verified", color: "bg-secondary text-white" },
    name: "South Coast Tiffin",
    rating: "4.9",
    cuisine: "South Indian • $",
    type: "Home Kitchen",
    price: "$9.00",
  },
  {
    id: 4,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuADJZnh-OBzg5lcYaxoNvHgJpCOm-cd0ejiUxOVr7be0OYUEIwda4fJ-s-v_9MBr3LVMOFRF1Oo8mtZj0KcBpihkCBf8kCL6JL0XUT-j1c7tCqc_-hHRWTDjypE5k9Qmt4dFMN27R1iH8UP7QsoHiDI2iNIZ2QnKkFY8T1MFOsP_5fmIbc3hPb93Zted9VEsBCBTl8Kd4ElD2HuoEYZy8c7GzE-Qr9aWX-0GmQbEX6dM1Cb6tLmdAW2Ps4N0TvLWzwLh-4uDy0iU2_P",
    dist: "1.5 km",
    badge: null,
    name: "Punjab Express",
    rating: "4.2",
    cuisine: "North Indian • $$",
    type: "Commercial",
    price: "$18.00",
  },
];

const TOP_RATED = [
  {
    id: 1,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrhsaVwxaOq9RpDXz6JVwxv3Dxdx-W6m6dM8FVWcd80j0Ux2TVnX82WFOr2ug7wvURiKGI-x0o2q9liHvExHl3G0kLpT_h7e4jVAeTFP0AqvzVp5HCymZqP7K7Zgw-Kk909kiV7kwmI6LIIFTVk_k8WIEDcWW7bbAi4mO9SLygHHqSBAQvBRYhYUqhaC8x5J1ynuYwzjcNbw9llJ3jwb8cKS45V6RANfoL1TUmRUzN7yxUBDXM89y_26k4SiY0xV8BihfZza3jCqF0",
    name: "Chef Mira's Table",
    rating: "5.0",
    reviews: "420+",
    quote: '"Best keto-friendly tiffins in the city!"',
  },
  {
    id: 2,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBV3O9rXMMy_jJtu7N7Yua5Ncgme5Y3cq5UYJdRawDs0eWMTWKtFgHwKW_417LIHoeze8nwRRFTmVLI5_iHwhuFQGskmZd-CoCRKD9OQ6qv8njIZyZjU7LoM_UfNxQfzyhxRPiN-jaKXzBLADt0TJSaE_ygMt4KHyRslcgBeR942B6xOVuJkfVm6nYJkYXJW0k_NCWgVWCx0mFThYB-lzc6X6Row68A8ISU98Ml2ZIpLZNKb84exlgsAg9IzwmJLIiJGliZ0jL6GtUV",
    name: "Organic Oasis",
    rating: "4.9",
    reviews: "1.2k",
    quote: '"The freshest farm-to-tiffin experience."',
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
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCADYCbz3js_MNrTmWfgWvsOUPMu5dav0oVNgZ6bfQYjnCQvh2HFoNogKR5fyX0CnwT4damfqIL39oMJpgNmZ8yiUh9D5Xebg7R62XCJkYbpsLzUcTWvb0ZJYc9d403_qX-dAw90Ryc5FPCCJl9LWhhBWO7kiiEk4MkW75j8WY0kbiSLj_BrZXp8uV70wkiE9RXzpwsBJQTziGs7igjoEk0IpH0OnV500ECgyxHAPHBLDEy50w273behgnLi5A5BEC5pXtTCPs5S_hi"
                />
              </div>
            </div>
          </div>
        }
      />

      <main className="max-w-[1400px] w-full mx-auto px-6 md:px-10 pt-12 pb-24 relative z-10 flex-grow">
        {/* Optimized Search Bar */}
        <section className="mb-16 max-w-3xl mx-auto text-center animate-[fade-in_0.5s_ease-out_forwards]">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-8 text-on-surface font-headline leading-tight">
            Find the perfect <span className="italic font-serif text-primary">homemade</span> meal
          </h1>

          <div className="bg-white/80 backdrop-blur-xl p-2 rounded-[2rem] shadow-[0_20px_40px_rgba(142,78,20,0.05)] flex items-center border border-white hover:shadow-[0_20px_50px_rgba(142,78,20,0.08)] transition-all">
            <div className="flex-grow flex items-center px-6 gap-4">
              <span className="material-symbols-outlined text-primary text-xl">search</span>
              <input
                className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/50 py-5 font-bold text-lg font-headline outline-none"
                placeholder="Search for providers, cuisines or dishes..."
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="bg-primary text-white px-10 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-sm hover:bg-primary/90 active:scale-95 transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 group flex items-center gap-2">
              Explore
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>

          {/* Related/Trending words */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mr-2 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">trending_up</span> Trending
            </span>
            {RELATED_WORDS.map((word) => (
              <button
                key={word}
                onClick={() => setSearch(word)}
                className="px-4 py-2 rounded-full text-xs font-bold bg-white/60 backdrop-blur-md hover:bg-primary hover:text-white transition-all border border-outline-variant/20 shadow-sm text-on-surface-variant hover:border-primary"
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
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary block mb-2">Editor's Pick</span>
              <h2 className="text-4xl font-extrabold tracking-tight text-on-surface font-headline">Curated for you</h2>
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
          <div className="flex justify-between items-end mb-10 pb-4 border-b border-outline-variant/20">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary block mb-2">Local Gems</span>
              <h2 className="text-4xl font-extrabold tracking-tight text-on-surface font-headline">The Neighborhood Feed</h2>
            </div>
            <button className="w-12 h-12 rounded-full bg-white border border-outline-variant/20 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors shadow-sm">
              <span className="material-symbols-outlined">tune</span>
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
