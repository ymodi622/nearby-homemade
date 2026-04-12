import { memo,  useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { SmallCard, MediumCard, LargeCard } from '../../components/common/TiffinCards';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';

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
  if (!document.getElementById('tiffin-styles')) {
    const style = document.createElement('style');
    style.id = 'tiffin-styles';
    style.textContent = `
      body { font-family: 'Manrope', sans-serif; }
      .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      .glass-nav { backdrop-filter: blur(20px); background: rgba(255, 248, 241, 0.85); }
      .match-badge { background: linear-gradient(135deg, #8E4E14 0%, #F4A261 100%); }
      .premium-shadow { box-shadow: 0 20px 40px rgba(30, 27, 23, 0.04); }
    `;
    document.head.appendChild(style);
  }
}

// ─── Data ────────────────────────────────────────────────────────────────────

const RELATED_WORDS = ['Thali', 'Healthy', 'Home Kitchen', 'Vegan', 'North Indian', 'Keto'];

const RECOMMENDED = [
  {
    id: 1,
    match: '98%',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAphMePtyFPDSz-GiwgYtug0pmPl-HrSArRxzn992YzIMJYL4FhjNX0crMnlvYu6bmCgOolMDKb5gptUbyUpChUqN0Rkb43f1d20OH_3vvkJc0vLt0A1FGgSh9x1FQ68Bcvr9VrPP8jQQfnM5Rnav_y3yoPLp6DwE4tS112qHv9_3PrAMc9qAWfgJYZHlbIsjMhYAdJrGc7KapNJDLxu91PrOR8D9TibIT9SwlgMIYuEAkohu5Z9ngtHi8Aj75LJjN4SZ5fJguItHt4',
    name: "Mom's Heritage Kitchen",
    rating: '4.9',
    desc: 'Authentic North Indian tiffins focusing on low-sodium and cold-pressed oils. Perfect for daily wellness.',
    tags: [
      { label: 'VEGAN OPTIONS', color: 'text-secondary bg-secondary-container/30' },
      { label: 'ZERO SUGAR', color: 'text-primary bg-primary-container/20' },
    ],
    price: '$12.50',
  },
  {
    id: 2,
    match: '95%',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWRoXFOedbmDxKy0yKvzcrQIIrk-NcisLrlntEZhpoJf3xMDicG15yHtqc1KhjSLddVo3CX8qQo0pFc2YIowfKN2NgOObN_MPNXuLRwF8eI--vz298CmvsN_7H9mlpfEas6yityDbcvDcYylw0pFOCdqPQHlmJ5Z0XM6kaBSI48HV7nH-np_IyHfxEGLHK6uuLAoeNMCl-u09_ua1oyundh6enfE3TvySmrSv9ht57y-Lnjlm293OAXfOYLp14-wZp3qsoXVB6VBpi',
    name: 'The Green Bowl Project',
    rating: '4.7',
    desc: 'High-protein, macro-balanced tiffins designed by nutritionists. Ideal for your fitness goals.',
    tags: [
      { label: 'HIGH PROTEIN', color: 'text-secondary bg-secondary-container/30' },
      { label: 'KETO FRIENDLY', color: 'text-primary bg-primary-container/20' },
    ],
    price: '$14.00',
  },
];

const NEARBY = [
  {
    id: 1,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJUOs2Qn7-5uJMmgJl_eNox0XXzGsBovCqUERWX4Y6_6UHeYxRJTqxPrFPyqQE-V5bmUgLPeF4YbTFMjJl5--1hXwZprzbPMDtJa300oRa37YjaAfrG4_TM-CIFAONapVpCwDI_0xHZJslkf6FTfvrAOI1KfbLtd4yjrG3mbk0mWXL7r5fiWSYOsOTks2K-EQH15BRUay-rqwAzK-A9gg6VxKbS-7Hy76u7iPJj1DFaHrjMy3bKxEAaoYSCOimSFIYy7kNIE83_CHF',
    dist: '2.4 km', badge: { label: 'Verified', color: 'bg-secondary text-white' },
    name: 'Annapurna Meals', rating: '4.8', cuisine: 'Homestyle Gujarati • $',
    type: 'Home Kitchen', price: '$10.00',
  },
  {
    id: 2,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlvmlIackYl9jmY3DESzXdw6xXLRjdTSodHR5rBXfYs6GAf7x_zpBdKM4fDFCqJyWjjpjylfdEfx_EcGEnyEn_PzdN0MMfzTAx7GkFz_hU0__QLbMAHEHG_qwFdcnY3NgWhExmzwGjmIhiKhQtf9jNvIzFnTKgZdjsZUZCszzd8u_M-2x3mnwghFeclk0GRWqTpv6E36pTYxne92WR-U2Q_TQDoD7nuY6LWtX9T8A9Ho7JO0YsYjVxbrb_HL8S_uEEI4kSz9bRojcG',
    dist: '0.8 km', badge: { label: 'New', color: 'bg-primary-container text-on-primary-container' },
    name: 'Royal Biryani Hub', rating: '4.5', cuisine: 'Hyderabadi • $$',
    type: 'Commercial', price: '$15.00',
  },
  {
    id: 3,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCT07D80P_eNz_eDD6Ijy9UgTumImWBcrYfhpFr4J0JNIPpdFxoMWRyvfbBmGUvaxMWpn7iwPL3u8F6KlEDMSpME2YKxyqWVL6roZJkCc_T3NLufQEsuSBmJR35lul6AR5hFJRoNk6Z_WA5fxt8wy7C8AxPSh-DKioylTR55H_QNRt8Tbad9jQGcsg-PYacOAbq-knn2u0bJ8_o3EdyegM7QIJERV3Kq9KMGV8QW1D8euQxNd0t-qoBP89ASjEZBR98f08cyUUbrhap',
    dist: '3.1 km', badge: { label: 'Verified', color: 'bg-secondary text-white' },
    name: 'South Coast Tiffin', rating: '4.9', cuisine: 'South Indian • $',
    type: 'Home Kitchen', price: '$9.00',
  },
  {
    id: 4,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADJZnh-OBzg5lcYaxoNvHgJpCOm-cd0ejiUxOVr7be0OYUEIwda4fJ-s-v_9MBr3LVMOFRF1Oo8mtZj0KcBpihkCBf8kCL6JL0XUT-j1c7tCqc_-hHRWTDjypE5k9Qmt4dFMN27R1iH8UP7QsoHiDI2iNIZ2QnKkFY8T1MFOsP_5fmIbc3hPb93Zted9VEsBCBTl8Kd4ElD2HuoEYZy8c7GzE-Qr9aWX-0GmQbEX6dM1Cb6tLmdAW2Ps4N0TvLWzwLh-4uDy0iU2_P',
    dist: '1.5 km', badge: null,
    name: 'Punjab Express', rating: '4.2', cuisine: 'North Indian • $$',
    type: 'Commercial', price: '$18.00',
  },
];

const TOP_RATED = [
  {
    id: 1,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrhsaVwxaOq9RpDXz6JVwxv3Dxdx-W6m6dM8FVWcd80j0Ux2TVnX82WFOr2ug7wvURiKGI-x0o2q9liHvExHl3G0kLpT_h7e4jVAeTFP0AqvzVp5HCymZqP7K7Zgw-Kk909kiV7kwmI6LIIFTVk_k8WIEDcWW7bbAi4mO9SLygHHqSBAQvBRYhYUqhaC8x5J1ynuYwzjcNbw9llJ3jwb8cKS45V6RANfoL1TUmRUzN7yxUBDXM89y_26k4SiY0xV8BihfZza3jCqF0',
    name: "Chef Mira's Table", rating: '5.0', reviews: '420+',
    quote: '"Best keto-friendly tiffins in the city!"',
  },
  {
    id: 2,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV3O9rXMMy_jJtu7N7Yua5Ncgme5Y3cq5UYJdRawDs0eWMTWKtFgHwKW_417LIHoeze8nwRRFTmVLI5_iHwhuFQGskmZd-CoCRKD9OQ6qv8njIZyZjU7LoM_UfNxQfzyhxRPiN-jaKXzBLADt0TJSaE_ygMt4KHyRslcgBeR942B6xOVuJkfVm6nYJkYXJW0k_NCWgVWCx0mFThYB-lzc6X6Row68A8ISU98Ml2ZIpLZNKb84exlgsAg9IzwmJLIiJGliZ0jL6GtUV',
    name: 'Organic Oasis', rating: '4.9', reviews: '1.2k',
    quote: '"The freshest farm-to-tiffin experience."',
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────

const Discovery = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => { injectAssets(); }, []);

  return (
    <div className="bg-surface text-on-surface">
      <Header 
        navItems={[]}
        rightAddon={
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-surface-container/50 px-4 py-2 rounded-full text-xs font-semibold text-on-surface-variant border border-outline-variant/10">
              <span className="material-symbols-outlined text-primary text-sm">location_on</span>
              <span>Downtown, San Francisco</span>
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
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCADYCbz3js_MNrTmWfgWvsOUPMu5dav0oVNgZ6bfQYjnCQvh2HFoNogKR5fyX0CnwT4damfqIL39oMJpgNmZ8yiUh9D5Xebg7R62XCJkYbpsLzUcTWvb0ZJYc9d403_qX-dAw90Ryc5FPCCJl9LWhhBWO7kiiEk4MkW75j8WY0kbiSLj_BrZXp8uV70wkiE9RXzpwsBJQTziGs7igjoEk0IpH0OnV500ECgyxHAPHBLDEy50w273behgnLi5A5BEC5pXtTCPs5S_hi"
                />
              </div>
            </div>
          </div>
        }
      />

      <main className="max-w-screen-2xl mx-auto px-6 md:px-8 pt-10 pb-24">

        {/* Optimized Search Bar */}
        <section className="mb-14 max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-8 text-on-surface">
            Find the perfect homemade meal
          </h1>
          <div className="bg-surface-container-lowest p-2 rounded-3xl premium-shadow flex items-center border border-outline-variant/5">
            <div className="flex-grow flex items-center px-5 gap-3">
              <span className="material-symbols-outlined text-outline">search</span>
              <input
                className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline/50 py-5 font-semibold text-lg"
                placeholder="Search for providers, cuisines or dishes..."
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="bg-primary hover:bg-primary/90 text-white px-10 py-5 rounded-2xl font-bold active:scale-95 transition-all shadow-lg hover:shadow-primary/20">
              Search
            </button>
          </div>

          {/* Related/Trending words */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mr-2">Trending:</span>
            {RELATED_WORDS.map((word) => (
              <button 
                key={word}
                onClick={() => setSearch(word)}
                className="px-4 py-1.5 rounded-full text-xs font-medium bg-surface-container hover:bg-primary-container hover:text-primary transition-all border border-outline-variant/10"
              >
                {word}
              </button>
            ))}
          </div>
        </section>

        {/* Recommended Section (Medium Cards) */}
        <section className="mb-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">Curated searches for you</h2>
              <p className="text-on-surface-variant text-sm font-medium mt-1">
                Based on your health profile and preferences.
              </p>
            </div>
            <button className="text-primary font-bold text-sm flex items-center gap-1 hover:underline transition-all">
              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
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

        {/* Nearby Tiffins (Small Cards) */}
        <section className="mb-20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Nearby Tiffins</h2>
            <div className="h-px flex-grow mx-8 bg-outline-variant/10 hidden md:block" />
            <button className="text-on-surface-variant hover:text-primary flex items-center gap-1 transition-colors">
              <span className="material-symbols-outlined">filter_list</span>
              <span className="text-xs font-bold">Sort</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {NEARBY.map((item) => (
              <SmallCard 
                key={item.id} 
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
            ))}
          </div>
        </section>

        {/* Top Rated Hero */}
        <section className="mb-20">
          <div className="bg-primary-container/10 rounded-[3rem] p-10 md:p-14 overflow-hidden relative border border-primary-container/20">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
            <div className="flex flex-col lg:flex-row gap-12 items-center relative z-10">
              <div className="lg:w-1/3">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary block mb-4">
                  Community Choice
                </span>
                <h2 className="text-4xl font-black tracking-tighter text-on-surface leading-none mb-6">
                  The High-Rate Heroes
                </h2>
                <p className="text-on-surface-variant text-base leading-relaxed mb-8">
                  Providers that consistently deliver 5-star experiences and soulful flavors in your area.
                </p>
                <button className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center transition-all group-hover:scale-110 shadow-lg group-hover:shadow-primary/30">
                    <span className="material-symbols-outlined">star</span>
                  </div>
                  <span className="font-bold text-on-surface group-hover:text-primary transition-colors">Top Rated Chefs</span>
                </button>
              </div>
              <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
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
        </section>
      </main>

      <Footer />

      {/* FAB */}
      <div className="fixed bottom-8 right-8 z-40">
        <button className="bg-primary text-on-primary w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
          <span className="material-symbols-outlined">shopping_basket</span>
        </button>
      </div>
    </div>
  );
}

export default memo(Discovery);
