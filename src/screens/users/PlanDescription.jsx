import { memo, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { injectAssets } from '../../helpers/injectAssets';
import constants from '../../helpers/constants';

// Fallback mock data (matches CreatePlan fields)
const FALLBACK_PLAN = {
  id: 'monthly',
  name: 'Monthly Subscription',
  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4WsPlUUvZvgqXLoGHLLgt8pbrjMeCsUzL8pdkEd5prJi0-n_O4D8CI-urO6YMdXN7AMot2nC1-BeaHLrF9k24Qv_NOoxmxmknhLxv0B20plXmr4OEJ3KZlR4gKCrix427iPsg0J2NIfXvgrOQxp6qvmUzgaMTvXyu6MJ2ipFJtjXlsn5BAi7SrVjKv4hg4-RGWMPN1Ezwn4AG7OHXd4nnSbZYE2hW4E5xysIf7D3M-o02woERFk4MSIktr4G5a-JKEo-BqD1PfEsz',
  desc: '22 Meals (Lunch or Dinner). Free delivery and one complimentary weekend special treat.',
  price: '₹3,499',
  unit: 'monthly billing',
  mealType: 'Both',
  spiceLevel: 'Mild',
  oilLevel: 'Minimal',
  cuisineType: 'Mixed',
  minDuration: '30 days',
  trialAvailable: true,
  trialPrice: '99',
  rotiCount: 3,
  extras: ['Dal', 'Rice', '1 Sabzi', 'Salad'],
  specialTags: ['Free Delivery', 'High Protein', 'Best Value'],
  weeklyMenu: {
    Mon: 'Dal Makhani, Jeera Rice, Roti',
    Tue: 'Rajma Chawal, Raita, Salad',
    Wed: 'Palak Paneer, Tawa Roti, Rice',
    Thu: 'Chana Masala, Bhatura, Onion Salad',
    Fri: 'Kadhi Chawal, Papad, Pickle',
    Sat: 'Special Biryani + Salan',
    Sun: 'Chef\'s Choice (Seasonal)',
  },
  allowSkip: true,
  allowPause: true,
  maxOrders: 20,
  dailyPrice: '180',
  weeklyPrice: '1200',
  monthlyPrice: '3499',
  featured: true,
};

const AttributeChip = ({ label }) => (
  <span className="px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-primary text-xs font-bold">
    {label}
  </span>
);

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
    <div className="flex items-center gap-3 text-on-surface-variant">
      <span className="material-symbols-outlined text-primary text-lg">{icon}</span>
      <span className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">{label}</span>
    </div>
    <span className="font-black text-on-surface">{value}</span>
  </div>
);

const PlanDescription = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { planId } = useParams();

  const plan = location.state?.plan || FALLBACK_PLAN;

  useEffect(() => { injectAssets(); }, []);

  const processingFee = 25;
  const price = parseInt((plan.monthlyPrice || plan.price?.replace(/[^0-9]/g, '')), 10) || 3499;
  const total = price + processingFee;

  return (
    <div className="bg-surface text-on-surface">
      <Header
        rightAddon={
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              Back to Kitchen
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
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

      <main className="max-w-7xl mx-auto px-6 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">

        {/* Left: Plan Details */}
        <div className="lg:col-span-8 space-y-10">

          {/* Hero Image + Title */}
          <section className="relative rounded-[2rem] overflow-hidden">
            <div className="h-72 md:h-96 w-full overflow-hidden">
              <img className="w-full h-full object-cover" src={plan.img} alt={plan.name} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              {plan.featured && (
                <span className="inline-block mb-3 bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-white/30">
                  ⭐ Best Value
                </span>
              )}
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">{plan.name}</h1>
              <p className="text-white/80 mt-2 text-lg">{plan.desc}</p>
            </div>
          </section>

          {/* Quick Stats */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: 'restaurant', label: 'Meal Type', value: plan.mealType || 'Both' },
              { icon: 'local_fire_department', label: 'Spice Level', value: plan.spiceLevel || 'Medium' },
              { icon: 'opacity', label: 'Oil Level', value: plan.oilLevel || 'Medium' },
              { icon: 'restaurant_menu', label: 'Cuisine', value: plan.cuisineType || 'Mixed' },
            ].map(stat => (
              <div key={stat.label} className="bg-surface-container-lowest border border-outline-variant/20 rounded-[1.5rem] p-5 text-center space-y-2">
                <span className="material-symbols-outlined text-primary text-2xl">{stat.icon}</span>
                <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{stat.label}</p>
                <p className="font-black text-on-surface">{stat.value}</p>
              </div>
            ))}
          </section>

          {/* What's Included */}
          <section className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
            <h2 className="text-xl font-black flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">lunch_dining</span>
              What's in Your Thali
            </h2>
            <div className="flex flex-wrap gap-3 mb-6">
              {plan.rotiCount > 0 && (
                <AttributeChip label={`${plan.rotiCount} Roti`} />
              )}
              {(plan.extras || []).map(item => (
                <AttributeChip key={item} label={item} />
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <InfoRow icon="timer" label="Min Duration" value={plan.minDuration || '30 days'} />
              <InfoRow icon="people" label="Daily Capacity" value={`${plan.maxOrders || 20} orders/day`} />
              <InfoRow icon="skip_next" label="Skip Meals" value={plan.allowSkip ? 'Allowed' : 'Not Allowed'} />
              <InfoRow icon="pause_circle" label="Pause Plan" value={plan.allowPause ? 'Allowed' : 'Not Allowed'} />
            </div>
          </section>

          {/* Weekly Menu */}
          {plan.weeklyMenu && (
            <section className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
              <h2 className="text-xl font-black flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary">event_note</span>
                Weekly Menu
              </h2>
              <div className="space-y-3">
                {Object.entries(plan.weeklyMenu).map(([day, meal]) => (
                  <div key={day} className="flex items-center gap-4 group">
                    <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary border border-primary/10 flex items-center justify-center font-black text-sm shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                      {day}
                    </div>
                    <div className="flex-1 bg-surface-container-low rounded-2xl px-5 py-4 text-sm font-semibold text-on-surface">
                      {meal || <span className="text-on-surface-variant italic">To be announced</span>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tags & Lifestyle */}
          {(plan.specialTags || plan.tags || []).length > 0 && (
            <section className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
              <h2 className="text-xl font-black flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary">star</span>
                Special Tags & Lifestyle
              </h2>
              <div className="flex flex-wrap gap-3">
                {(plan.specialTags || plan.tags || []).map(tag => (
                  <span
                    key={tag}
                    className="px-5 py-2.5 rounded-2xl border-2 bg-secondary/5 border-secondary/20 text-secondary font-bold text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Trial Meal Booking */}
          {plan.trialAvailable && (
            <section className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-3xl">science</span>
                </div>
                <div>
                  <h2 className="text-xl font-black">Book a Trial Meal</h2>
                  <p className="text-on-surface-variant text-sm mt-0.5">
                    Taste the quality before committing to a full plan — just ₹{plan.trialPrice}.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                    Delivery Date
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-surface-container-low border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:border-primary transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full address"
                    className="w-full bg-surface-container-low border-outline-variant/20 border-2 rounded-2xl p-4 text-base focus:border-primary transition-all outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-outline-variant/10">
                <div>
                  <p className="text-2xl font-black text-primary">₹{plan.trialPrice}</p>
                  <p className="text-xs text-on-surface-variant">one-time · no commitment</p>
                </div>
                <button
                  onClick={() => {/* navigate to checkout with isTrial */}}
                  className="flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined">science</span>
                  Book Trial Meal
                </button>
              </div>
            </section>
          )}

        </div>

        {/* Right: Sticky Purchase Panel */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="bg-white rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.07)] border border-outline-variant/10 overflow-hidden">
              <div className="bg-primary p-6 text-on-primary">
                <h3 className="text-xl font-black">Subscribe Now</h3>
                <p className="text-sm opacity-80 mt-1">Confirm your plan and start eating well</p>
              </div>
              <div className="p-6 space-y-6">
                {/* Plan summary */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-surface-container overflow-hidden shrink-0">
                    <img className="w-full h-full object-cover" alt={plan.name} src={plan.img} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-on-surface">{plan.name}</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">{plan.mealType} • {plan.minDuration || '30 days'}</p>
                  </div>
                </div>

                {/* Pricing breakdown */}
                <div className="space-y-3 pt-4 border-t border-outline-variant/10">
                  {[
                    { label: 'Plan Price', value: `₹${price.toLocaleString('en-IN')}.00` },
                    { label: 'Packaging & Delivery', value: 'FREE', green: true },
                    { label: 'Processing Fee', value: `₹${processingFee}.00` },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">{row.label}</span>
                      <span className={row.green ? 'text-secondary font-bold' : 'font-medium'}>{row.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-4 text-xl border-t border-outline-variant/10">
                    <span className="font-black">Total</span>
                    <span className="font-black text-primary">₹{(total).toLocaleString('en-IN')}.00</span>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => navigate(constants.route.checkout, { state: { plan } })}
                  className="w-full bg-primary py-5 rounded-2xl text-on-primary font-black text-lg shadow-lg hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  Confirm & Pay
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant/60 font-medium">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  Secure encrypted checkout
                </div>

                {/* Trial CTA */}
                {plan.trialAvailable && (
                  <button
                    onClick={() => navigate(constants.route.checkout, { state: { plan, isTrial: true } })}
                    className="w-full py-3 rounded-2xl text-primary font-bold text-sm border-2 border-primary/20 hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">science</span>
                    Order Trial Meal — ₹{plan.trialPrice}
                  </button>
                )}
              </div>
            </div>

            {/* Meta info */}
            <div className="bg-surface-container-high rounded-[2rem] p-6 space-y-4">
              {[
                { icon: 'timer', label: 'Delivery Window', value: '12:30 PM — 1:30 PM' },
                { icon: 'eco', label: 'Eco Impact', value: 'Reusable Tiffin Boxes' },
                { icon: 'verified', label: 'Kitchen Status', value: 'FSSAI Verified' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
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
};

export default memo(PlanDescription);
