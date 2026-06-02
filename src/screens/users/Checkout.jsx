import { memo, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { injectAssets } from '../../helpers/injectAssets';
import constants from '../../helpers/constants';

const PAYMENT_METHODS = [
  { id: 'upi',     label: 'UPI (PhonePe, Google Pay, BHIM)', icon: 'qr_code_2' },
  { id: 'card',    label: 'Credit / Debit Card',              icon: 'credit_card' },
  { id: 'netbank', label: 'Net Banking',                      icon: 'account_balance' },
];

// Parse "30 days" / "7 days" / "15 days" → number
const parseMinDays = (str) => {
  if (!str) return 30;
  const n = parseInt(str, 10);
  return isNaN(n) ? 30 : n;
};

const today = () => new Date().toISOString().split('T')[0];

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const plan = location.state?.plan || null;
  const isTrial = location.state?.isTrial || false;

  const minDays = parseMinDays(plan?.minDuration);
  const [duration, setDuration] = useState(minDays);
  const [startDate, setStartDate] = useState(today());
  const [quantity, setQuantity] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [address, setAddress] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Compute pricing
  const dailyRate = parseInt(plan?.dailyPrice || plan?.price?.replace(/[^0-9]/g, '') || 180, 10);
  const basePrice = isTrial
    ? parseInt(plan?.trialPrice || 99, 10)
    : dailyRate * duration * quantity;
  const gst = Math.round(basePrice * 0.05);
  const total = basePrice + gst;

  const addDays = (n) => setDuration((d) => Math.max(minDays, d + n));

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Header
        rightAddon={
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-bold text-sm"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              Back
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

      <main className="max-w-6xl mx-auto px-6 md:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Left: Form Steps */}
          <div className="flex-grow lg:w-2/3 space-y-10">

            {/* Plan summary banner */}
            {plan && (
              <div className="bg-primary/5 border border-primary/10 rounded-[2rem] p-6 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                  <img src={plan.img} alt={plan.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">
                    {isTrial ? 'Trial Meal' : 'Subscription Plan'}
                  </p>
                  <h2 className="text-xl font-black text-on-surface">{plan.name}</h2>
                  <p className="text-sm text-on-surface-variant mt-0.5">{plan.mealType} · {plan.cuisineType}</p>
                </div>
                <button
                  onClick={() => navigate(-1)}
                  className="text-xs font-bold text-primary underline shrink-0"
                >
                  Change
                </button>
              </div>
            )}

            {/* Step 1: Duration (only for subscription) */}
            {!isTrial && (
              <section className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary font-black text-sm">1</span>
                  <h2 className="text-2xl font-black tracking-tight">Subscription Duration</h2>
                </div>

                <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm space-y-6">
                  <div className="flex items-center gap-6 bg-surface-container-low p-6 rounded-[1.5rem] border border-outline-variant/10">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">calendar_month</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <input
                          type="number"
                          min={minDays}
                          value={duration}
                          onChange={(e) => {
                            const v = parseInt(e.target.value, 10);
                            if (!isNaN(v) && v >= minDays) setDuration(v);
                          }}
                          className="w-24 bg-transparent text-4xl font-black outline-none"
                        />
                        <span className="text-xl font-bold text-on-surface-variant">days</span>
                      </div>
                      <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant">
                        Minimum: {minDays} days
                      </span>
                    </div>
                  </div>

                  {/* Quick add buttons */}
                  <div className="flex flex-wrap gap-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant w-full">Quick Add</p>
                    {[
                      { label: '+1 Week', days: 7, icon: 'date_range' },
                      { label: '+2 Weeks', days: 14, icon: 'date_range' },
                      { label: '+1 Month', days: 30, icon: 'event_note' },
                      { label: '+3 Months', days: 90, icon: 'event_note' },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => addDays(opt.days)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl border-2 border-outline-variant/20 bg-surface-container-lowest font-bold text-sm text-on-surface hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
                      >
                        <span className="material-symbols-outlined text-sm">{opt.icon}</span>
                        {opt.label}
                      </button>
                    ))}
                    {duration > minDays && (
                      <button
                        onClick={() => setDuration(minDays)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl border-2 border-outline-variant/20 bg-surface-container-lowest font-bold text-sm text-on-surface-variant hover:border-red-400 hover:text-red-500 transition-all"
                      >
                        <span className="material-symbols-outlined text-sm">restart_alt</span>
                        Reset to Min
                      </button>
                    )}
                  </div>

                  {/* Meals per delivery */}
                  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
                    <div className="flex items-center gap-3 text-on-surface-variant">
                      <span className="material-symbols-outlined text-primary">lunch_dining</span>
                      <span className="text-sm font-black uppercase tracking-widest">Meals per Delivery</span>
                    </div>
                    <div className="flex items-center gap-3 bg-surface-container-high rounded-xl p-1">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-9 h-9 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">remove</span>
                      </button>
                      <span className="px-4 font-black text-on-surface">{quantity}</span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-9 h-9 flex items-center justify-center hover:bg-white rounded-lg transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Step 2: Dates & Address */}
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary font-black text-sm">
                  {isTrial ? '1' : '2'}
                </span>
                <h2 className="text-2xl font-black tracking-tight">Delivery Details</h2>
              </div>

              <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                    Start Date
                  </label>
                  <input
                    className="w-full bg-surface-container-low border-outline-variant/20 border-2 rounded-2xl p-4 text-lg focus:border-primary transition-all outline-none"
                    type="date"
                    min={today()}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black tracking-widest uppercase text-on-surface-variant ml-1">
                    Delivery Address
                  </label>
                  <div className="relative">
                    <input
                      className="w-full bg-surface-container-low border-outline-variant/20 border-2 rounded-2xl p-4 pl-12 text-lg focus:border-primary transition-all outline-none"
                      type="text"
                      placeholder="Enter your delivery address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">location_on</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Step 3: Payment */}
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary font-black text-sm">
                  {isTrial ? '2' : '3'}
                </span>
                <h2 className="text-2xl font-black tracking-tight">Payment Method</h2>
              </div>

              <div className="space-y-3">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 font-bold transition-all ${
                      selectedPayment === method.id
                        ? 'bg-primary/5 border-primary text-on-surface shadow-sm'
                        : 'bg-surface-container-lowest border-outline-variant/20 text-on-surface-variant hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedPayment === method.id ? 'bg-primary text-white' : 'bg-outline-variant/20 text-on-surface-variant'}`}>
                        <span className="material-symbols-outlined text-lg">{method.icon}</span>
                      </div>
                      <span>{method.label}</span>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${selectedPayment === method.id ? 'bg-primary border-primary' : 'border-outline-variant'}`}>
                      {selectedPayment === method.id && (
                        <span className="material-symbols-outlined text-white text-sm">check</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </section>

          </div>

          {/* Right: Order Summary */}
          <div className="lg:w-1/3">
            <aside className="sticky top-28 bg-surface-container-lowest border border-outline-variant/20 rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.07)] overflow-hidden">
              <div className="bg-primary p-6 text-on-primary">
                <h3 className="text-xl font-black">Order Summary</h3>
                <p className="text-sm opacity-80 mt-1">{isTrial ? 'Trial meal booking' : `${duration} day subscription`}</p>
              </div>
              <div className="p-6 space-y-6">

                {/* Kitchen */}
                <div className="flex items-center gap-4">
                  {plan?.img && (
                    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                      <img src={plan.img} alt={plan.name} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-secondary">Kitchen</p>
                    <p className="font-black text-on-surface">{plan?.name || "Amma's Homestyle Kitchen"}</p>
                    <p className="text-xs text-on-surface-variant">{plan?.mealType} · {plan?.cuisineType}</p>
                  </div>
                </div>

                {/* Breakdown */}
                <div className="space-y-3 pt-4 border-t border-outline-variant/10 text-sm">
                  {isTrial ? (
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Trial Meal</span>
                      <span className="font-bold">₹{parseInt(plan?.trialPrice || 99, 10).toLocaleString('en-IN')}</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">
                          ₹{dailyRate}/day × {duration} days × {quantity}
                        </span>
                        <span className="font-bold">₹{basePrice.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Delivery</span>
                        <span className="font-bold text-secondary">FREE</span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">GST (5%)</span>
                    <span className="font-bold">₹{gst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between pt-4 text-xl border-t border-outline-variant/10">
                    <span className="font-black">Total</span>
                    <span className="font-black text-primary">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* CTA */}
                <button className="w-full bg-primary py-5 rounded-2xl text-on-primary font-black text-lg shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-3">
                  {isTrial ? 'Book Trial Meal' : 'Start Subscription'}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant/60 font-medium">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  Secure encrypted checkout
                </div>
                <p className="text-center text-[11px] text-on-surface-variant leading-relaxed">
                  By proceeding, you agree to TiffinAI's{' '}
                  <a className="underline hover:text-primary" href="#">Terms of Service</a> and{' '}
                  <a className="underline hover:text-primary" href="#">Privacy Policy</a>.
                </p>
              </div>
            </aside>
          </div>

        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};
export default memo(Checkout);
