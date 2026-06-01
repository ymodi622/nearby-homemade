import { memo, useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import constants from "../../helpers/constants";

const PLANS = [
  { id: "daily", icon: "calendar_today", label: "Daily", desc: "Perfect for trying us out. Cancel anytime.", price: "₹149 / meal" },
  { id: "weekly", icon: "date_range", label: "Weekly", desc: "7 days of home-cooked goodness.", price: "₹129 / meal", popular: true },
  { id: "monthly", icon: "event_note", label: "Monthly", desc: "The best value for busy pros.", price: "₹109 / meal" },
];

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI (PhonePe, Google Pay)", icon: "qr_code_2" },
  { id: "card", label: "Credit / Debit Card", icon: "credit_card" },
  { id: "netbank", label: "Net Banking", icon: "account_balance" },
];

const Checkout = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState("weekly");
  const [selectedPayment, setSelectedPayment] = useState("upi");
  const [quantity, setQuantity] = useState(1);
  const [startDate, setStartDate] = useState("2024-05-20");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="bg-surface text-on-surface min-h-screen font-manrope selection:bg-primary/20 selection:text-primary relative flex flex-col">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <Header
        navItems={[]}
        rightAddon={
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-outline-variant/20 hover:bg-white transition-colors text-sm font-bold shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
            Cancel
          </button>
        }
      />

      <main className="max-w-[1400px] mx-auto w-full px-6 md:px-10 py-12 flex-grow relative z-10 animate-[fade-in_0.5s_ease-out_forwards]">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface mb-3">
            Secure <span className="text-primary italic font-serif">Checkout</span>
          </h1>
          <p className="text-on-surface-variant font-body">Complete your order with Amma's Homestyle Kitchen</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left: Steps */}
          <div className="flex-grow lg:w-3/5 space-y-12">
            {/* Step 1: Plan Selection */}
            <section className="bg-white/70 backdrop-blur-2xl rounded-[3rem] p-8 md:p-10 shadow-[0_20px_60px_rgba(142,78,20,0.03)] border border-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>

              <div className="flex items-center gap-4 mb-8">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-black font-headline text-lg">
                  1
                </span>
                <h2 className="text-2xl font-black font-headline tracking-tight">Subscription Plan</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`relative cursor-pointer p-6 rounded-[2rem] border-2 transition-all group ${
                      selectedPlan === plan.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-outline-variant/10 bg-white hover:border-primary/30 hover:shadow-md"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 right-4 bg-secondary px-3 py-1 rounded-full text-[9px] font-black text-white tracking-widest uppercase shadow-sm">
                        POPULAR
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${selectedPlan === plan.id ? "bg-primary text-white" : "bg-surface-container text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary"}`}
                      >
                        <span className="material-symbols-outlined text-[18px]">{plan.icon}</span>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPlan === plan.id ? "border-primary bg-primary" : "border-outline-variant/30 bg-white"}`}
                      >
                        {selectedPlan === plan.id && <span className="material-symbols-outlined text-[12px] font-black text-white">check</span>}
                      </div>
                    </div>
                    <h3 className="font-bold font-headline text-lg mb-1">{plan.label}</h3>
                    <p className="text-xs text-on-surface-variant font-body mb-4">{plan.desc}</p>
                    <p className="font-black text-on-surface">{plan.price}</p>
                  </div>
                ))}
              </div>

              {/* Delivery Details */}
              <div className="bg-surface-container-lowest p-6 rounded-[2rem] border border-outline-variant/10">
                <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-on-surface-variant">Delivery Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-on-surface">Quantity per Delivery</label>
                    <div className="flex items-center bg-white rounded-2xl p-1.5 w-fit border border-outline-variant/20 shadow-sm">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high rounded-xl transition-colors text-on-surface"
                      >
                        <span className="material-symbols-outlined text-sm">remove</span>
                      </button>
                      <span className="px-6 font-black font-headline text-lg">{quantity}</span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high rounded-xl transition-colors text-on-surface"
                      >
                        <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-on-surface">First Delivery Date</label>
                    <div className="bg-white rounded-2xl border border-outline-variant/20 shadow-sm overflow-hidden flex items-center pr-4 focus-within:border-primary transition-colors">
                      <input
                        className="w-full bg-transparent border-none px-5 py-4 font-bold text-on-surface outline-none"
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Step 2: Payment Details */}
            <section className="bg-white/70 backdrop-blur-2xl rounded-[3rem] p-8 md:p-10 shadow-[0_20px_60px_rgba(142,78,20,0.03)] border border-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-secondary"></div>

              <div className="flex items-center gap-4 mb-8">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary/10 text-secondary font-black font-headline text-lg">
                  2
                </span>
                <h2 className="text-2xl font-black font-headline tracking-tight">Payment Method</h2>
              </div>

              <div className="space-y-4">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`flex items-center p-5 rounded-[1.5rem] border-2 cursor-pointer transition-all ${
                      selectedPayment === method.id
                        ? "border-secondary bg-secondary/5"
                        : "border-outline-variant/10 bg-white hover:border-secondary/30"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selectedPayment === method.id ? "border-secondary" : "border-outline-variant/30"
                      }`}
                    >
                      {selectedPayment === method.id && <div className="w-3 h-3 rounded-full bg-secondary"></div>}
                    </div>
                    <div className="ml-5 flex-grow">
                      <div className="flex items-center justify-between">
                        <span className={`font-bold ${selectedPayment === method.id ? "text-secondary font-headline" : "text-on-surface"}`}>
                          {method.label}
                        </span>
                        <span
                          className={`material-symbols-outlined ${selectedPayment === method.id ? "text-secondary" : "text-on-surface-variant/40"}`}
                        >
                          {method.icon}
                        </span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:w-2/5">
            <aside className="sticky top-28">
              <div className="bg-white/90 backdrop-blur-2xl p-8 rounded-[3rem] shadow-[0_40px_100px_rgba(142,78,20,0.08)] border border-white">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-6">Order Summary</h3>

                <div className="flex items-center gap-5 mb-8 pb-8 border-b border-outline-variant/10">
                  <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden shadow-inner shrink-0">
                    <img
                      alt="Provider"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkEaz1FMOS1nDhc9TtaZUoR1h6gojNus272lc6eEmbYWYFAEaekR8ollCsg2VC-ebTZ7Hl9Bcq35r7dIm47trq6FPyKCFCrfHHK7UAzwOMXz3IkqjYGKdx-j6MhMTJvIHBKZuBTUUhs1nkcrLwDdm2hIIKRznshf7IzWVv8AIXW7-ft2F0HWudwZgSYjo1jTkpmOWk5Kq_7exRIy2e0pRi5cdn5Bqt4OwF9IpZeRo_SOym8BWSgJ75vQ2ekdj7GITOHyW7UZDZXFNJ"
                    />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-secondary tracking-widest uppercase mb-1">Local Home Kitchen</p>
                    <h4 className="font-bold font-headline text-xl leading-tight">Amma's Homestyle Kitchen</h4>
                  </div>
                </div>

                <div className="space-y-5 text-sm font-body">
                  {[
                    { label: "Weekly Plan (7 Days)", value: "₹903.00" },
                    { label: "Quantity", value: `${quantity}x` },
                    { label: "Delivery Fee", value: "FREE", green: true },
                    { label: "GST (5%)", value: "₹45.15" },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center text-on-surface-variant">
                      <span>{row.label}</span>
                      <span className={row.green ? "text-secondary font-black bg-secondary/10 px-2 py-0.5 rounded-md" : "font-bold text-on-surface"}>
                        {row.value}
                      </span>
                    </div>
                  ))}

                  <div className="pt-6 mt-6 border-t border-outline-variant/10">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant mb-1">Total to pay</p>
                        <p className="text-4xl font-black font-headline text-primary">₹948.15</p>
                      </div>
                      <p className="text-[10px] text-right text-on-surface-variant/60 leading-tight font-bold bg-surface-container-lowest px-3 py-2 rounded-xl">
                        Recurring every
                        <br />
                        Sunday at 11:00 AM
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => navigate(constants.route.dashboard)}
                  className="w-full mt-10 py-5 px-6 bg-primary text-white rounded-[1.5rem] font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  Complete Purchase
                  <span className="material-symbols-outlined font-black group-hover:translate-x-1 transition-transform">lock</span>
                </button>
                <p className="mt-6 text-center text-[10px] text-on-surface-variant/60 font-bold leading-relaxed">
                  By clicking "Complete Purchase", you agree to TiffinAI's
                  <br />
                  <a className="underline hover:text-primary transition-colors" href="#">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a className="underline hover:text-primary transition-colors" href="#">
                    Privacy Policy
                  </a>
                  .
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
