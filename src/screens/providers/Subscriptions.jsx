import { memo, useState, useEffect } from 'react';
import Sidebar from '../../components/layout/sidebar/Sidebar';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';
import { injectAssets } from '../../helpers/injectAssets';
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from '../../helpers/providerNav';

const ACTIVE_SUBS = [
  {
    id: 'SUB-9081',
    customer: 'Rahul Kapoor',
    email: 'rahul.k@gmail.com',
    plan: 'Weekly Homestyle Thali',
    price: '₹120/meal',
    startDate: 'May 20, 2026',
    endDate: 'June 20, 2026',
    mealsRemaining: 18,
    mealsTotal: 30,
    status: 'Active',
    avatarBg: 'bg-primary-container/20 text-primary',
    initials: 'RK'
  },
  {
    id: 'SUB-4102',
    customer: 'Sanya Malhotra',
    email: 'sanya.m@yahoo.com',
    plan: 'Low-Carb Health Bowl',
    price: '₹180/meal',
    startDate: 'May 15, 2026',
    endDate: 'June 15, 2026',
    mealsRemaining: 8,
    mealsTotal: 20,
    status: 'Expiring Soon',
    avatarBg: 'bg-[#F2E8DF] text-[#8E4E14]',
    initials: 'SM'
  },
  {
    id: 'SUB-2289',
    customer: 'Arun Varma',
    email: 'arun.v@outlook.com',
    plan: 'Standard Homestyle Thali',
    price: '₹120/meal',
    startDate: 'May 1, 2026',
    endDate: 'May 31, 2026',
    mealsRemaining: 2,
    mealsTotal: 10,
    status: 'Active',
    avatarBg: 'bg-amber-100 text-amber-700',
    initials: 'AV'
  }
];

const PAST_SUBS = [
  {
    id: 'SUB-1102',
    customer: 'Priya Sharma',
    email: 'priya.s@gmail.com',
    plan: 'Weekly Homestyle Thali',
    price: '₹120/meal',
    startDate: 'April 1, 2026',
    endDate: 'May 1, 2026',
    status: 'Completed',
    avatarBg: 'bg-[#F2E8DF] text-[#8E4E14]',
    initials: 'PS'
  },
  {
    id: 'SUB-0988',
    customer: 'Vikram Singh',
    email: 'vikram.s@live.com',
    plan: 'Low-Carb Health Bowl',
    price: '₹180/meal',
    startDate: 'March 15, 2026',
    endDate: 'April 15, 2026',
    status: 'Cancelled',
    avatarBg: 'bg-rose-100 text-rose-700',
    initials: 'VS'
  }
];

const Subscriptions = () => {
  const navigate = useNavigate();
  const [subTab, setSubTab] = useState('active'); // 'active' | 'past'

  useEffect(() => {
    injectAssets();
  }, []);

  const handleTabChange = (id) => {
    handleProviderTabChange(navigate, id);
  };

  const list = subTab === 'active' ? ACTIVE_SUBS : PAST_SUBS;

  return (
    <div className="bg-surface text-on-surface flex min-h-screen font-manrope">
      {/* Sidebar */}
      <Sidebar 
        navItems={PROVIDER_NAV_ITEMS}
        activeTab="subscriptions"
        onTabChange={handleTabChange}
      />

      {/* Main Content */}
      <main className="flex-grow ml-64 p-10">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight">Subscriptions</h1>
            <p className="text-on-surface-variant mt-2 font-medium">Monitor your active customers and historical plans.</p>
          </div>
        </header>

        {/* Inner Tabs */}
        <div className="flex gap-4 mb-8 border-b border-outline-variant/10 pb-4">
          <button
            onClick={() => setSubTab('active')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
              subTab === 'active'
                ? 'bg-[#F4A261] text-white shadow-md shadow-[#F4A261]/20'
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Active Subscriptions ({ACTIVE_SUBS.length})
          </button>
          <button
            onClick={() => setSubTab('past')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
              subTab === 'past'
                ? 'bg-[#F4A261] text-white shadow-md shadow-[#F4A261]/20'
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Past Subscriptions ({PAST_SUBS.length})
          </button>
        </div>

        {/* Grid Lists */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((sub) => (
            <div
              key={sub.id}
              className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-surface-container-high/40 border border-outline-variant/10 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`h-12 w-12 rounded-2xl ${sub.avatarBg} flex items-center justify-center font-black text-sm`}>
                      {sub.initials}
                    </div>
                    <div>
                      <h3 className="font-black text-[#1E1B17]">{sub.customer}</h3>
                      <p className="text-xs text-[#1E1B17]/60 font-medium">{sub.email}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    sub.status === 'Active'
                      ? 'bg-emerald-100 text-emerald-800'
                      : sub.status === 'Expiring Soon'
                      ? 'bg-amber-100 text-amber-800'
                      : sub.status === 'Completed'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}>
                    {sub.status}
                  </span>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#1E1B17]/5 mb-6">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-[#1E1B17]/50">SUBSCRIBED PLAN</span>
                    <span className="font-black text-[#1E1B17]">{sub.plan}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-[#1E1B17]/50">RATE</span>
                    <span className="font-black text-[#1E1B17]">{sub.price}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-[#1E1B17]/50">DURATION</span>
                    <span className="font-black text-[#1E1B17]">{sub.startDate} - {sub.endDate}</span>
                  </div>
                  {sub.mealsRemaining !== undefined && (
                    <div className="pt-2">
                      <div className="flex justify-between text-[11px] mb-1 font-bold">
                        <span className="text-[#1E1B17]/50">MEALS DELIVERED</span>
                        <span className="text-[#8E4E14]">{sub.mealsTotal - sub.mealsRemaining} / {sub.mealsTotal}</span>
                      </div>
                      <div className="w-full h-2 bg-[#F2E8DF] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#F4A261] rounded-full transition-all duration-500"
                          style={{ width: `${((sub.mealsTotal - sub.mealsRemaining) / sub.mealsTotal) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-[#1E1B17]/5">
                <button className="flex-grow py-3 rounded-xl bg-surface-container-low text-on-surface-variant font-bold text-xs hover:bg-[#F2E8DF] transition-colors">
                  Contact Customer
                </button>
                <button className="py-3 px-4 rounded-xl bg-surface-container-low text-on-surface-variant font-bold text-xs hover:bg-[#F2E8DF] hover:text-[#8E4E14] transition-colors">
                  <span className="material-symbols-outlined text-sm">more_horiz</span>
                </button>
              </div>
            </div>
          ))}
        </section>

        <footer className="mt-20 pt-10 border-t border-outline-variant/10 text-center">
          <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">© 2024 TiffinAI • Handmade with precision</p>
        </footer>
      </main>
    </div>
  );
};

export default memo(Subscriptions);
