import { memo, useState } from "react";

import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";

const TABS = [
  { id: "meals", label: "My Meals", icon: "restaurant" },
  { id: "taste", label: "My Taste", icon: "favorite" },
  { id: "profile", label: "My Profile", icon: "person" },
];

const ORDERS = [
  {
    id: "ORD-209",
    provider: "The Marigold Kitchen",
    status: "Arriving Today",
    time: "12:30 PM — 1:30 PM",
    type: "Monthly Subscription",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCf-EPf8UsuNwdkQsCTXDpE9oFs0XC-x6n122LGV9MXrBGwQr6naEBnZ9pVMKwkZ_bDSDE3ZMO_FUoldDGcRcp3jLSB8lnppuuDh0vX2QxZaXchzc6pT8_ABmMnoW1IHcU0S06OTakRWQaKx42xmL_J1OH0K0lHT7NhlpJtyKgI2hiAFTtZ5kekL5zYqScMyzyDrojBCgdRLxhbXJWvnfazvf9xgLtbFRhVBGz9gStxSkDKHU8FZyzK0yLjbdifoIRJQL5UzBm5j9CP",
  },
  {
    id: "ORD-104",
    provider: "Green Bowl Project",
    status: "Delivered",
    time: "Yesterday",
    type: "Weekly Keto Plan",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWRoXFOedbmDxKy0yKvzcrQIIrk-NcisLrlntEZhpoJf3xMDicG15yHtqc1KhjSLddVo3CX8qQo0pFc2YIowfKN2NgOObN_MPNXuLRwF8eI--vz298CmvsN_7H9mlpfEas6yityDbcvDcYylw0pFOCdqPQHlmJ5Z0XM6kaBSI48HV7nH-np_IyHfxEGLHK6uuLAoeNMCl-u09_ua1oyundh6enfE3TvySmrSv9ht57y-Lnjlm293OAXfOYLp14-wZp3qsoXVB6VBpi",
  },
];

const DIETARY_PREFS = [
  { id: "veg", label: "Vegetarian", active: true },
  { id: "vegan", label: "Vegan", active: false },
  { id: "keto", label: "Keto Friendly", active: true },
  { id: "jain", label: "Jain (No Onion/Garlic)", active: false },
  { id: "gluten", label: "Gluten Free", active: false },
  { id: "dairy", label: "Dairy Free", active: false },
];

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("meals");

  return (
    <div className="bg-surface text-on-surface min-h-screen font-manrope selection:bg-primary/20 selection:text-primary relative flex flex-col">
      {/* Immersive Organic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <Header navItems={[]} />

      <main className="max-w-[1200px] w-full mx-auto px-6 md:px-10 pt-10 pb-24 relative z-10 flex-grow animate-[fade-in_0.5s_ease-out_forwards]">
        {/* Dashboard Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black font-headline text-on-surface mb-2">
            Welcome to your <span className="text-primary italic font-serif">Kitchen</span>
          </h1>
          <p className="text-on-surface-variant font-body text-lg">Hi Arjun, manage your meals, tastes, and profile here.</p>
        </div>

        {/* Tabbed Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold uppercase tracking-widest text-xs transition-all flex-shrink-0 ${
                activeTab === tab.id
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white/60 backdrop-blur-md text-on-surface-variant hover:bg-white hover:text-on-surface border border-outline-variant/10"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="bg-white/70 backdrop-blur-2xl rounded-[3rem] p-8 md:p-12 shadow-[0_20px_60px_rgba(142,78,20,0.05)] border border-white min-h-[500px]">
          {/* MY MEALS */}
          {activeTab === "meals" && (
            <div className="animate-[slide-up_0.4s_ease-out_forwards]">
              <h2 className="text-2xl font-black font-headline mb-8">Upcoming Deliveries</h2>
              <div className="space-y-6">
                {ORDERS.map((order, idx) => (
                  <div
                    key={order.id}
                    className="bg-white p-6 rounded-[2rem] border border-outline-variant/10 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6 group hover:shadow-md transition-shadow"
                  >
                    <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                      <img
                        src={order.img}
                        alt={order.provider}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span
                          className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                            order.status === "Arriving Today" ? "bg-primary/10 text-primary" : "bg-surface-container-high text-on-surface-variant"
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="text-xs font-bold text-on-surface-variant">{order.time}</span>
                      </div>
                      <h3 className="text-xl font-bold font-headline mb-1">{order.provider}</h3>
                      <p className="text-sm text-on-surface-variant font-body">{order.type}</p>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                      <button className="flex-1 md:flex-none bg-surface-container-lowest text-on-surface px-6 py-3 rounded-[1rem] font-bold text-sm border border-outline-variant/20 hover:bg-surface-container transition-colors">
                        Track
                      </button>
                      <button className="flex-1 md:flex-none bg-primary/5 text-primary px-6 py-3 rounded-[1rem] font-bold text-sm hover:bg-primary/10 transition-colors">
                        Manage
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MY TASTE */}
          {activeTab === "taste" && (
            <div className="animate-[slide-up_0.4s_ease-out_forwards] max-w-3xl">
              <h2 className="text-2xl font-black font-headline mb-4">Dietary Profile</h2>
              <p className="text-on-surface-variant font-body mb-8 leading-relaxed">
                We use these preferences to curate your discovery feed. Tell us what you love, and what you'd rather avoid.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
                {DIETARY_PREFS.map((pref) => (
                  <button
                    key={pref.id}
                    className={`flex flex-col items-center justify-center p-6 rounded-[2rem] border-2 transition-all group ${
                      pref.active
                        ? "border-primary bg-primary/5 text-primary shadow-sm"
                        : "border-outline-variant/10 bg-white text-on-surface-variant hover:border-primary/30"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 transition-colors ${
                        pref.active
                          ? "bg-primary text-white"
                          : "bg-surface-container text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary"
                      }`}
                    >
                      {pref.active ? (
                        <span className="material-symbols-outlined text-[16px] font-black">check</span>
                      ) : (
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      )}
                    </div>
                    <span className="font-bold text-sm text-center font-headline leading-tight">{pref.label}</span>
                  </button>
                ))}
              </div>

              <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-outline-variant/10">
                <h3 className="font-bold font-headline mb-4">Spice Level</h3>
                <div className="flex gap-2">
                  {["Mild", "Medium", "Hot", "Extra Hot"].map((level, i) => (
                    <button
                      key={level}
                      className={`flex-1 py-3 rounded-xl font-bold text-xs transition-colors ${
                        i === 1
                          ? "bg-secondary text-white shadow-md"
                          : "bg-white border border-outline-variant/20 hover:bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <button className="mt-8 bg-primary text-white px-8 py-4 rounded-[1.5rem] font-black tracking-widest uppercase text-xs shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                Save Recipe
              </button>
            </div>
          )}

          {/* MY PROFILE */}
          {activeTab === "profile" && (
            <div className="animate-[slide-up_0.4s_ease-out_forwards] max-w-2xl">
              <h2 className="text-2xl font-black font-headline mb-8">Personal Details</h2>

              <div className="flex items-center gap-6 mb-10 pb-10 border-b border-outline-variant/10">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg relative group cursor-pointer">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCADYCbz3js_MNrTmWfgWvsOUPMu5dav0oVNgZ6bfQYjnCQvh2HFoNogKR5fyX0CnwT4damfqIL39oMJpgNmZ8yiUh9D5Xebg7R62XCJkYbpsLzUcTWvb0ZJYc9d403_qX-dAw90Ryc5FPCCJl9LWhhBWO7kiiEk4MkW75j8WY0kbiSLj_BrZXp8uV70wkiE9RXzpwsBJQTziGs7igjoEk0IpH0OnV500ECgyxHAPHBLDEy50w273behgnLi5A5BEC5pXtTCPs5S_hi"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-white">edit</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-headline mb-1">Arjun Mehta</h3>
                  <p className="text-on-surface-variant text-sm font-body mb-3">arjun.foodie@example.com</p>
                  <span className="bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    Premium Member
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {[
                  { label: "Full Name", value: "Arjun Mehta" },
                  { label: "Phone Number", value: "+1 (555) 123-4567" },
                  { label: "Delivery Address", value: "123 Market St, Apt 4B, San Francisco, CA 94105" },
                ].map((field) => (
                  <div
                    key={field.label}
                    className="bg-white p-5 rounded-2xl border border-outline-variant/10 focus-within:border-primary/50 transition-colors"
                  >
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">{field.label}</label>
                    <input type="text" defaultValue={field.value} className="w-full bg-transparent font-bold text-on-surface outline-none" />
                  </div>
                ))}
              </div>

              <button className="mt-8 bg-primary text-white px-8 py-4 rounded-[1.5rem] font-black tracking-widest uppercase text-xs shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                Update Profile
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default memo(UserDashboard);
