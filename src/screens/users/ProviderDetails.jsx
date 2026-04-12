import { memo,  useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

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
    `;
    document.head.appendChild(style);
  }
}



const PLANS = [
  {
    id: 'veg',
    featured: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf-EPf8UsuNwdkQsCTXDpE9oFs0XC-x6n122LGV9MXrBGwQr6naEBnZ9pVMKwkZ_bDSDE3ZMO_FUoldDGcRcp3jLSB8lnppuuDh0vX2QxZaXchzc6pT8_ABmMnoW1IHcU0S06OTakRWQaKx42xmL_J1OH0K0lHT7NhlpJtyKgI2hiAFTtZ5kekL5zYqScMyzyDrojBCgdRLxhbXJWvnfazvf9xgLtbFRhVBGz9gStxSkDKHU8FZyzK0yLjbdifoIRJQL5UzBm5j9CP',
    name: 'Standard Veg Lunch',
    desc: 'A balanced meal with 2 rotis, dal, seasonal subzi, rice, and fresh buttermilk.',
    price: '₹180',
    unit: 'per meal',
    cta: null,
  },
  {
    id: 'monthly',
    featured: true,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4WsPlUUvZvgqXLoGHLLgt8pbrjMeCsUzL8pdkEd5prJi0-n_O4D8CI-urO6YMdXN7AMot2nC1-BeaHLrF9k24Qv_NOoxmxmknhLxv0B20plXmr4OEJ3KZlR4gKCrix427iPsg0J2NIfXvgrOQxp6qvmUzgaMTvXyu6MJ2ipFJtjXlsn5BAi7SrVjKv4hg4-RGWMPN1Ezwn4AG7OHXd4nnSbZYE2hW4E5xysIf7D3M-o02woERFk4MSIktr4G5a-JKEo-BqD1PfEsz',
    name: 'Monthly Subscription',
    desc: '22 Meals (Lunch or Dinner). Free delivery and one complimentary weekend special treat.',
    price: '₹3,499',
    unit: 'monthly billing',
    cta: 'Subscribe',
  },
  {
    id: 'jain',
    featured: false,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtwlpsFk-QqSsoSSF4mxx8anhkIxI88Fn0RBP-Vt6cuxOy2wtXjWCSezrxvCANRabmMGfMGATvD2B2GP1R7dDK8oHVy7wC-IfoDlRFKpXne-563nb4iuSya7iAhyK4QMjZVGJjE4j37L-wcMWwQJPI2m0Ij7QHm8LRD10Q2mITds04u01to7GVqMwdeKybGnkwWtPWst3OYOPgPEPXZfxobI2osRk6nKdpyzwPGHDPogKoHnHSt3GQ9vOhKeIvhVZlwgYuQqj9sPMN',
    name: 'Jain Dinner Plan',
    desc: 'Strict Jain preparation without onion, garlic, or root vegetables. Light & Satvik.',
    price: '₹210',
    unit: 'per meal',
    cta: null,
  },
];

const REVIEWS = [
  {
    initials: 'RD',
    name: 'Rahul Deshmukh',
    time: '2 days ago',
    stars: 5,
    avatarBg: 'bg-primary-fixed-dim',
    avatarText: 'text-on-primary-fixed',
    text: '"Reminds me exactly of my mom\'s dal. It\'s not greasy at all which is so rare for tiffin services. Highly recommended the monthly plan!"',
  },
  {
    initials: 'AK',
    name: 'Ananya Kapoor',
    time: '1 week ago',
    stars: 4,
    avatarBg: 'bg-secondary-fixed-dim',
    avatarText: 'text-on-secondary-fixed',
    text: '"The Jain dinner plan is a savior for my elderly parents. Very light on the stomach and the packaging is excellent."',
  },
];

const METRICS = [
  { label: 'Spice Consistency', filled: 4, total: 5, color: 'bg-primary', value: 'High (4/5)' },
  { label: 'Oil Level', filled: 2, total: 5, color: 'bg-secondary', value: 'Minimal (2/5)' },
  { label: 'Overall Taste', filled: 5, total: 5, color: 'bg-primary', value: 'Exceptional (5/5)' },
];

const ProviderDetail = () => {
  useEffect(() => { injectAssets(); }, []);

  return (
    <div className="bg-surface text-on-surface">
      <Header 
        navItems={[
          { label: 'How it Works', href: '#' },
          { label: 'Pricing', href: '#' },
          { label: 'Become a Provider', href: '#' }
        ]}
        actions={[
          { label: 'Login', onClick: () => {}, variant: 'text' },
          { label: 'Signup', onClick: () => {}, variant: 'primary' }
        ]}
        rightAddon={
          <div className="flex items-center gap-4 text-primary">
            <span className="material-symbols-outlined cursor-pointer">notifications</span>
            <span className="material-symbols-outlined cursor-pointer">person</span>
          </div>
        }
      />

      <main className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-16">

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
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuANlVBLUtYm5QxPy-q4MmABFo3bNZnPWxVS12y3_obzJhlrQjVqoLH70n8WolljA1caaj3NND4FMyttZw01cAqKltuOjZC-QUh-TzuTk9Puiz83WK8WxyahhNiK3VxLHgNq25pxDdn117c74te109PTcIyGTf1Jpb7RnXOAdkHv0cfu6MwcfQEo1DL9uL64Sl_vsP2ZpKdYdbeD935F_OkiOe4IPXd27eKrSq-_f557YSZGgEXphMGimp8KLcz5cvStjFByWpaqHnGX"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Subscription Plans */}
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
                  <div key={plan.id} className="bg-primary text-on-primary p-6 rounded-[2rem] shadow-xl relative overflow-hidden group">
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      Best Value
                    </div>
                    <div className="h-40 mb-6 rounded-2xl overflow-hidden bg-white/10">
                      <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" alt={plan.name} src={plan.img} />
                    </div>
                    <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                    <p className="text-sm text-on-primary/80 mb-6">{plan.desc}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <div>
                        <span className="text-2xl font-black">{plan.price}</span>
                        <span className="text-xs text-on-primary/70 block">{plan.unit}</span>
                      </div>
                      <button className="bg-white text-primary p-3 rounded-xl active:scale-95 transition-all font-bold">
                        Subscribe
                      </button>
                    </div>
                  </div>
                ) : (
                  <div key={plan.id} className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 border border-outline-variant/10 group">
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
                      <button className="bg-primary-container text-on-primary-container p-3 rounded-xl active:scale-95 transition-all">
                        <span className="material-symbols-outlined">add_shopping_cart</span>
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          </section>

          {/* Reviews & Trust */}
          <section className="bg-surface-container-low rounded-[2rem] p-10">
            <h2 className="text-3xl font-black mb-8">Performance &amp; Trust</h2>

            {/* Metrics */}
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

            {/* Review Cards */}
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
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            {/* Selection Panel */}
            <div className="bg-white rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.05)] border border-outline-variant/10 overflow-hidden">
              <div className="bg-primary p-6 text-on-primary">
                <h3 className="text-xl font-black">My Selection</h3>
                <p className="text-sm opacity-80">Confirm your subscription details</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-surface-container overflow-hidden shrink-0">
                    <img
                      className="w-full h-full object-cover"
                      alt="subscription"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCq5xrK0iGBbO8hEaqJIKj325XQclSdcXmOYyssbgVjIiq0mjdHSPI-muvekLOjZwkstgdGD5Gu0pdg2JrhILNxdIMXHW74oV9ZmHYUJg4RyR3koga99B6mPnTnGetAqbz3O_rIJXJnHjU8pRbihUGanSz8biMnihOJ77-xfYm0QahA5NfXfUTCQ45Pypa3QY7cR2r3vp0yAPsoYZrIquE2TW0h7LlqZjTEHeymBwTY3VwKrX2mwo4bvN3e0XOqq9a2ZKB8lB17rv1E"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <span className="font-bold">Monthly Subscription</span>
                      <span className="font-black text-primary">₹3,499</span>
                    </div>
                    <span className="text-xs text-on-surface-variant">22 Meals • Lunch Only</span>
                    <div className="flex items-center gap-4 mt-2">
                      <button className="text-xs font-bold text-primary underline">Edit</button>
                      <button className="text-xs font-bold text-error">Remove</button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t border-outline-variant/10">
                  {[
                    { label: 'Subtotal', value: '₹3,499.00' },
                    { label: 'Packaging & Delivery', value: 'FREE', green: true },
                    { label: 'Processing Fee', value: '₹25.00' },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">{row.label}</span>
                      <span className={row.green ? 'text-secondary font-medium' : 'font-medium'}>{row.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-4 text-xl">
                    <span className="font-black">Total</span>
                    <span className="font-black text-primary">₹3,524.00</span>
                  </div>
                </div>

                <button className="w-full bg-primary py-5 rounded-2xl text-on-primary font-black text-lg shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3">
                  Confirm and Pay
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant/60 font-medium">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  Secure encrypted checkout
                </div>
              </div>
            </div>

            {/* Provider Meta */}
            <div className="bg-surface-container-high rounded-[2rem] p-6 space-y-4">
              {[
                { icon: 'timer', label: 'Delivery Window', value: '12:30 PM — 1:30 PM' },
                { icon: 'eco', label: 'Eco Impact', value: 'Reusable Tiffin Boxes' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant">{item.label}</p>
                    <p className="text-sm font-bold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      <Footer />
    </div>
  );
}
export default memo(ProviderDetail);
