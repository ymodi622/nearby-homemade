import { memo } from "react";
import Sidebar from "../../components/layout/sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";

const MENU_PLANS = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000",
    price: "₹120/meal",
    name: "Standard Homestyle Thali",
    desc: "3 Sabzi, Dal, Rice, 4 Roti, Salad & Pickle.",
    tags: [
      { label: "High Protein", color: "bg-secondary/10 text-secondary border border-secondary/20" },
      { label: "Veg", color: "bg-surface-container-high text-on-surface-variant border border-outline/20" },
    ],
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000",
    price: "₹180/meal",
    name: "Low-Carb Health Bowl",
    desc: "Quinoa or Millet based healthy meals with steamed veggies.",
    tags: [
      { label: "Keto", color: "bg-secondary/10 text-secondary border border-secondary/20" },
      { label: "Gluten Free", color: "bg-secondary/10 text-secondary border border-secondary/20" },
    ],
  },
];

const MenuManagement = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <Sidebar navItems={PROVIDER_NAV_ITEMS} activeTab="menu" onTabChange={(id) => handleProviderTabChange(navigate, id)} />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pt-12 lg:pt-0">
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Menu <span className="italic font-serif text-primary">Management</span>
              </h1>
              <p className="text-on-surface-variant mt-2 font-medium font-body text-lg">Create and manage your unique subscription plans.</p>
            </div>
            <button
              onClick={() => navigate(constants.route.createPlan)}
              className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined">add</span>
              Create New Plan
            </button>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] overflow-hidden shadow-[0_20px_40px_rgba(142,78,20,0.04)] border border-white group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-56 relative overflow-hidden">
                  <img
                    src={plan.img}
                    alt={plan.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 px-5 py-2 bg-white/90 backdrop-blur-md rounded-2xl font-black text-primary shadow-lg border border-white">
                    {plan.price}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black font-headline mb-3">{plan.name}</h3>
                  <p className="text-sm text-on-surface-variant font-medium line-clamp-2 mb-6 font-body leading-relaxed">{plan.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {plan.tags.map((tag) => (
                      <span key={tag.label} className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${tag.color}`}>
                        {tag.label}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-outline-variant/20">
                    <div className="flex gap-4">
                      <button className="w-12 h-12 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all shadow-sm">
                        <span className="material-symbols-outlined text-sm">edit</span>
                      </button>
                      <button className="w-12 h-12 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-error/10 hover:text-error hover:border-error/20 transition-all shadow-sm">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                    <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline px-4 py-2 hover:bg-primary/5 rounded-xl transition-colors">
                      View Performance
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Empty State / Add Card */}
            <button
              onClick={() => navigate(constants.route.createPlan)}
              className="bg-white/40 backdrop-blur-xl rounded-[2.5rem] border-2 border-dashed border-outline-variant/40 flex flex-col items-center justify-center p-12 hover:bg-white/80 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all gap-4 group min-h-[400px]"
            >
              <div className="w-20 h-20 rounded-[1.5rem] bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform border border-primary/10">
                <span className="material-symbols-outlined text-primary text-4xl">add</span>
              </div>
              <div className="text-center">
                <p className="font-black text-xl font-headline text-on-surface mb-2">Add another plan</p>
                <p className="text-sm text-on-surface-variant font-body">Diversify your kitchen's offerings</p>
              </div>
            </button>
          </section>
        </div>
      </main>
    </div>
  );
};

export default memo(MenuManagement);
