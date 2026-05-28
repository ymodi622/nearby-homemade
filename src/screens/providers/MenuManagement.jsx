import { memo,  useState, useEffect } from 'react';
import Sidebar from '../../components/layout/sidebar/Sidebar';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';

function injectAssets() {
  if (!document.getElementById('manrope-font')) {
    const l = document.createElement('link');
    l.id = 'manrope-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap';
    document.head.appendChild(l);
  }
  if (!document.getElementById('material-icons')) {
    const l = document.createElement('link');
    l.id = 'material-icons'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap';
    document.head.appendChild(l);
  }
}

const NAV_ITEMS = [
    { id: 'overview',    icon: 'dashboard',        label: 'Overview' },
    { id: 'orders',      icon: 'receipt_long',     label: 'Orders' },
    { id: 'menu',        icon: 'restaurant_menu',  label: 'Menu Management' },
    { id: 'reviews',     icon: 'star',             label: 'Reviews' },
    { id: 'availability',icon: 'toggle_on',        label: 'Availability' },
];

const MENU_PLANS = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000',
    price: '₹120/meal',
    name: 'Standard Homestyle Thali',
    desc: '3 Sabzi, Dal, Rice, 4 Roti, Salad & Pickle.',
    tags: [
      { label: 'High Protein', color: 'bg-secondary/10 text-secondary' },
      { label: 'Veg', color: 'bg-surface-variant text-on-surface-variant' },
    ],
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000',
    price: '₹180/meal',
    name: 'Low-Carb Health Bowl',
    desc: 'Quinoa or Millet based healthy meals with steamed veggies.',
    tags: [
      { label: 'Keto', color: 'bg-secondary/10 text-secondary' },
      { label: 'Gluten Free', color: 'bg-secondary/10 text-secondary' },
    ],
  },
];

const MenuManagement = () => {
  const navigate = useNavigate();

  useEffect(() => {
    injectAssets();
  }, []);

  return (
    <div className="bg-surface text-on-surface flex min-h-screen font-manrope">
      {/* Sidebar */}
      <Sidebar 
        navItems={NAV_ITEMS}
        activeTab="menu"
        onTabChange={(id) => {
            if (id === 'overview') navigate(constants.route.providerOverview);
        }}
      />

      {/* Main Content */}
      <main className="flex-grow ml-64 p-10">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight">Menu Management</h1>
            <p className="text-on-surface-variant mt-2 font-medium">Create and manage your subscription plans.</p>
          </div>
          <button 
            onClick={() => navigate(constants.route.createPlan)}
            className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">add</span>
            Create New Plan
          </button>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU_PLANS.map((plan) => (
                <div key={plan.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-surface-container-high/40 border border-outline-variant/10 group">
                    <div className="h-48 relative overflow-hidden">
                        <img 
                          src={plan.img} 
                          alt={plan.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                        <div className="absolute top-4 right-4 px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl font-black text-primary shadow-lg">
                            {plan.price}
                        </div>
                    </div>
                    <div className="p-8">
                        <h3 className="text-xl font-black mb-2">{plan.name}</h3>
                        <p className="text-sm text-on-surface-variant font-medium line-clamp-2 mb-6">{plan.desc}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-8">
                            {plan.tags.map(tag => (
                                <span key={tag.label} className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${tag.color}`}>
                                    {tag.label}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center justify-between pt-6 border-t border-outline-variant/10">
                            <div className="flex gap-4">
                                <button className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-all">
                                    <span className="material-symbols-outlined text-sm">edit</span>
                                </button>
                                <button className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-red-50 hover:text-red-500 transition-all">
                                    <span className="material-symbols-outlined text-sm">delete</span>
                                </button>
                            </div>
                            <button className="text-xs font-black uppercase tracking-widest text-primary hover:underline">
                                View Performance
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {/* Empty State / Add Card */}
            <button 
                onClick={() => navigate(constants.route.createPlan)}
                className="bg-surface-container-low rounded-[2.5rem] border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center p-12 hover:bg-surface-container-high hover:border-primary/40 transition-all gap-4 group"
            >
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary text-3xl">add</span>
                </div>
                <div className="text-center">
                    <p className="font-black text-on-surface">Add another plan</p>
                    <p className="text-xs text-on-surface-variant mt-1">Diversify your kitchen's offerings</p>
                </div>
            </button>
        </section>

        <footer className="mt-20 pt-10 border-t border-outline-variant/10 text-center">
            <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">© 2024 TiffinAI • Handmade with precision</p>
        </footer>
      </main>
    </div>
  );
}

export default memo(MenuManagement);
