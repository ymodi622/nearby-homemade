import { memo,  useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

function injectAssets() {
  if (!document.getElementById('manrope-font')) {
    const l = document.createElement('link');
    l.id = 'manrope-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap';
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
      .editorial-shadow { box-shadow: 0 20px 40px rgba(30, 27, 23, 0.04); }
    `;
    document.head.appendChild(style);
  }
}



const TABS = ['Active Orders', 'Upcoming Deliveries', 'Completed Orders', 'Cancelled Orders'];

const ACTIVE_ORDERS = [
  {
    id: 1,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1wN4ZyxLEr9k7EoBHsRSwFyFv2k8GU1ekt7DEOopw4LVuwzBXK47kPiTrfXWiNZ30LWLdJupgEJxm4gIRjXGv1yI1EdQybdMoH5Ik-vWtr-iitR3ZKzUlA352Vpi8y5f7w6AaEliuV9FfO8nhFm361mGAaAd0fv__3wFmxztct5Fg5F1kDs02uTAL4MNpZDMlCAxJcMqpK251cvZ0bBoBH6-dZNNnCH5cB04_O2xz3glqmqOpBXMybj-0WihRSGOpQjOwn3jHWGXz',
    name: "Annapurna's Kitchen",
    plan: 'Standard Vegetarian Meal Plan',
    mealsLeft: 22,
    nextDelivery: 'Arriving at 1:30 PM Today',
  },
  {
    id: 2,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNTWV-ZC5nbIpos4_dJ1yJ9Smnz1KD1Dcx6ygLpde9Qby_ScX1sLqg112L1aAmoDfwOk_iSwJGbYX_Q1X53u7jvb5bf9cePyJ-2mjpKb1nrehnBIwL5qwTR4xWHAM4E_lXcSUi0OAc8qDPPdyfe7XtFrvRhV69-0NBBLKnr9PViE62fleHUI_CQV9VIG_pWyJwKBR44S8tSlaVPyTXlnIPVx2GaCDjMghxn-8hjGjk-ZMusMpwP7Osws99Lt3p6Ah15ofZr2K8Vx22',
    name: 'Green Plate AI',
    plan: 'Keto-Friendly Lunch Subscription',
    mealsLeft: 14,
    nextDelivery: 'Scheduled for 12:45 PM tomorrow',
  },
];

function ActiveOrderCard({ order }) {
  return (
    <div className="bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col md:flex-row gap-6 editorial-shadow group hover:translate-y-[-4px] transition-all duration-300">
      <div className="w-full md:w-40 h-40 rounded-2xl overflow-hidden flex-shrink-0 relative">
        <img alt={order.name} className="w-full h-full object-cover" src={order.img} />
        <div className="absolute top-2 left-2 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
          ACTIVE
        </div>
      </div>
      <div className="flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-on-surface">{order.name}</h3>
            <span className="text-secondary font-bold text-sm bg-secondary/10 px-3 py-1 rounded-full">Paid</span>
          </div>
          <p className="text-on-surface-variant text-sm mb-4">{order.plan}</p>
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-[#F4A261] text-lg">event_repeat</span>
            <span className="text-sm font-semibold">{order.mealsLeft} meals left</span>
          </div>
          <div className="bg-surface-container-low p-4 rounded-xl flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              local_shipping
            </span>
            <div>
              <p className="text-xs uppercase font-bold tracking-wider opacity-60">Next Delivery</p>
              <p className="text-sm font-bold text-on-surface">{order.nextDelivery}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="px-5 py-2.5 bg-primary text-on-primary rounded-xl font-bold text-sm active:scale-95 transition-transform">
            Track Delivery
          </button>
          <button className="px-5 py-2.5 text-primary border border-outline-variant/30 rounded-xl font-bold text-sm hover:bg-surface-container-low transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

const MyOrders = () => {
  const [activeTab, setActiveTab] = useState(0);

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
          { label: 'Signup', onClick: () => {}, variant: 'primary' }
        ]}
        rightAddon={
          <div className="flex items-center gap-4 text-primary">
            <span className="material-symbols-outlined cursor-pointer hover:text-primary-container transition-colors">notifications</span>
            <span className="material-symbols-outlined cursor-pointer hover:text-primary-container transition-colors">person</span>
          </div>
        }
      />

      <main className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-2">My Subscriptions</h1>
          <p className="text-on-surface-variant opacity-80">Managing your curated culinary journeys.</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-10 pb-4 border-b border-outline-variant/10">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeTab === i
                  ? 'bg-primary-container text-on-primary-container font-bold shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ACTIVE_ORDERS.map((order) => (
            <ActiveOrderCard key={order.id} order={order} />
          ))}

          {/* Bento Stats Row */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            <div className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10 flex flex-col justify-center text-center">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">auto_awesome</span>
              <h4 className="font-bold text-lg mb-1">Weekly Savings</h4>
              <p className="text-on-surface-variant text-sm opacity-80">You've saved 12 hours of cooking this week!</p>
            </div>
            <div className="bg-secondary/5 rounded-[2rem] p-8 border border-secondary/10 flex flex-col justify-center text-center">
              <span className="material-symbols-outlined text-secondary text-4xl mb-4">nutrition</span>
              <h4 className="font-bold text-lg mb-1">Healthy Streak</h4>
              <p className="text-on-surface-variant text-sm opacity-80">15 consecutive healthy meals logged.</p>
            </div>
            <div className="bg-surface-container-high rounded-[2rem] p-8 border border-outline-variant/20 flex flex-col justify-center items-center text-center">
              <button className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center mb-4 active:scale-90 transition-all">
                <span className="material-symbols-outlined">add</span>
              </button>
              <h4 className="font-bold text-lg mb-1">New Subscription</h4>
              <p className="text-on-surface-variant text-sm opacity-80">Explore curated meal plans</p>
            </div>
          </div>

          {/* Recently Completed */}
          <div className="lg:col-span-2 mt-12">
            <h2 className="text-2xl font-bold text-on-surface mb-6">Recently Completed</h2>
            <div className="bg-surface-container-low rounded-[1.5rem] p-6 flex flex-col md:flex-row gap-6 opacity-80 hover:opacity-100 transition-opacity">
              <div className="w-full md:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 grayscale">
                <img
                  alt="Spicy Food"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUGKnMB-g52rGTawjnXCwDP1uy_cW8Mr6qB9yOTGagfos1uCSXNpNbkwjC1qWfDlldLYmv19qBFhqpXrAmNIA9cTIrj1ISG_E_OcUU6grpsVTgFTMa7OBytXdPwy8eB2SuWgU0zUxMDflGpMQ4lLXhYtJz2iJ0J8cmEl3CBa1bv0PMj-QVCVHM_OJ6dd_fKUddjOrxw3Fg9aMIEecp8-q1K72e5tIrVLro5zmynObgyG0L0NsnDXg4_R9psftlPhwZGnsNeeGSalk9"
                />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-on-surface">Spice Route Tiffin</h3>
                    <span className="text-on-surface-variant/60 font-medium text-xs">Completed Oct 12</span>
                  </div>
                  <p className="text-on-surface-variant text-xs">30-Day Family Pack</p>
                </div>
                <div className="mt-4 flex gap-4">
                  <button className="text-primary font-bold text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">star</span> Leave Review
                  </button>
                  <button className="text-on-surface-variant font-bold text-sm">Order Again</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
export default memo(MyOrders);
