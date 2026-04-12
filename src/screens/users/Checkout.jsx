import { memo,  useState, useEffect } from 'react';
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
      body { font-family: 'Manrope', sans-serif; background-color: #fff8f1; }
      .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
    `;
    document.head.appendChild(style);
  }
}



const PLANS = [
  { id: 'daily',   icon: 'calendar_today', label: 'Daily',   desc: 'Perfect for trying us out. Cancel anytime.',        price: '₹149 / meal' },
  { id: 'weekly',  icon: 'date_range',     label: 'Weekly',  desc: '7 days of home-cooked goodness.',                   price: '₹129 / meal', popular: true },
  { id: 'monthly', icon: 'event_note',     label: 'Monthly', desc: 'The best value for busy pros.',                     price: '₹109 / meal' },
];

const PAYMENT_METHODS = [
  { id: 'upi',     label: 'UPI (PhonePe, Google Pay, BHIM)',   icon: 'qr_code_2' },
  { id: 'card',    label: 'Credit / Debit Card',               icon: 'credit_card' },
  { id: 'netbank', label: 'Net Banking',                       icon: 'account_balance' },
];

const Checkout = () => {
  const [selectedPlan, setSelectedPlan] = useState('weekly');
  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [quantity, setQuantity] = useState(1);
  const [startDate, setStartDate] = useState('2024-05-20');

  useEffect(() => { injectAssets(); }, []);

  return (
    <div className="text-on-surface bg-surface min-h-screen">
      <Header 
        navItems={[
          { label: 'How it Works', href: '#' },
          { label: 'Pricing', href: '#' },
          { label: 'Become a Provider', href: '#' }
        ]}
        rightAddon={
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-primary cursor-pointer">notifications</span>
            <span className="material-symbols-outlined text-primary cursor-pointer">person</span>
          </div>
        }
      />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Left: Steps */}
          <div className="flex-grow lg:w-2/3 space-y-10">

            {/* Step 1: Plan */}
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold text-sm">1</span>
                <h2 className="text-2xl font-bold tracking-tight">Select Subscription Plan</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`relative cursor-pointer p-6 rounded-xl bg-surface-container-lowest shadow-sm border-2 transition-all ${
                      selectedPlan === plan.id ? 'border-primary' : 'border-transparent hover:border-primary-container'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 right-4 bg-secondary px-3 py-1 rounded-full text-[10px] font-bold text-white tracking-widest uppercase">
                        MOST POPULAR
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-4">
                      <span className="material-symbols-outlined text-primary text-3xl">{plan.icon}</span>
                      <input
                        readOnly
                        checked={selectedPlan === plan.id}
                        className="w-5 h-5 text-primary border-outline-variant focus:ring-primary-container"
                        type="radio"
                        name="plan"
                      />
                    </div>
                    <h3 className="font-bold text-lg">{plan.label}</h3>
                    <p className="text-sm text-on-surface-variant mt-1">{plan.desc}</p>
                    <p className="mt-4 font-bold text-primary">{plan.price}</p>
                  </div>
                ))}
              </div>

              {/* Qty + Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface">Quantity per Delivery</label>
                  <div className="flex items-center bg-surface-container-high rounded-xl p-1 w-fit">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-highest rounded-lg transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">remove</span>
                    </button>
                    <span className="px-6 font-bold">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-highest rounded-lg transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-on-surface">Start Date</label>
                  <input
                    className="w-full bg-surface-container-high border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-container text-on-surface"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
              </div>
            </section>

            <hr className="border-outline-variant/20" />

            {/* Step 2: Payment */}
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold text-sm">2</span>
                <h2 className="text-2xl font-bold tracking-tight">Payment Method</h2>
              </div>
              <div className="space-y-3">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className="flex items-center p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 cursor-pointer hover:bg-surface-container transition-colors"
                  >
                    <input
                      readOnly
                      checked={selectedPayment === method.id}
                      className="w-5 h-5 text-primary focus:ring-primary-container"
                      name="payment"
                      type="radio"
                    />
                    <div className="ml-4 flex-grow">
                      <div className="flex items-center justify-between">
                        <span className="font-bold">{method.label}</span>
                        <span className="material-symbols-outlined opacity-40">{method.icon}</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:w-1/3">
            <aside className="sticky top-28 bg-surface-container-low p-8 rounded-2xl shadow-[0_40px_80px_rgba(30,27,23,0.08)] border border-outline-variant/10">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>

              <div className="flex items-center gap-4 mb-8">
                <img
                  alt="Provider"
                  className="w-16 h-16 rounded-xl object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkEaz1FMOS1nDhc9TtaZUoR1h6gojNus272lc6eEmbYWYFAEaekR8ollCsg2VC-ebTZ7Hl9Bcq35r7dIm47trq6FPyKCFCrfHHK7UAzwOMXz3IkqjYGKdx-j6MhMTJvIHBKZuBTUUhs1nkcrLwDdm2hIIKRznshf7IzWVv8AIXW7-ft2F0HWudwZgSYjo1jTkpmOWk5Kq_7exRIy2e0pRi5cdn5Bqt4OwF9IpZeRo_SOym8BWSgJ75vQ2ekdj7GITOHyW7UZDZXFNJ"
                />
                <div>
                  <p className="text-xs font-bold text-secondary tracking-widest uppercase">KITCHEN</p>
                  <h4 className="font-bold text-lg">Amma's Homestyle Kitchen</h4>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                {[
                  { label: 'Weekly Plan (7 Days)', value: '₹903.00' },
                  { label: 'Delivery Fee', value: 'FREE', green: true },
                  { label: 'GST (5%)', value: '₹45.15' },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between items-center text-on-surface-variant">
                    <span>{row.label}</span>
                    <span className={row.green ? 'text-secondary font-medium' : ''}>{row.value}</span>
                  </div>
                ))}
                <div className="pt-4 mt-4 border-t border-outline-variant/20">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs text-on-surface-variant mb-1">Total to pay</p>
                      <p className="text-3xl font-black text-primary">₹948.15</p>
                    </div>
                    <p className="text-[10px] text-right text-on-surface-variant leading-tight">
                      Recurring every<br />Sunday at 11:00 AM
                    </p>
                  </div>
                </div>
              </div>

              <button className="w-full mt-8 py-4 px-6 bg-primary-container text-on-primary-container rounded-xl font-bold text-lg shadow-lg shadow-primary-container/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3">
                Start Subscription
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <p className="mt-4 text-center text-[11px] text-on-surface-variant">
                By clicking "Start Subscription", you agree to TiffinAI's{' '}
                <a className="underline" href="#">Terms of Service</a> and{' '}
                <a className="underline" href="#">Privacy Policy</a>.
              </p>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
export default memo(Checkout);
