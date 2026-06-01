import { memo, useState } from "react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="w-full max-w-5xl animate-[fade-in_0.5s_ease-out]">
      {/* Editorial Header */}
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline tracking-tight mb-4">
          Account <span className="italic font-serif text-primary">Settings</span>
        </h1>
        <p className="text-on-surface-variant text-lg font-body max-w-2xl">
          Manage your personal information, security preferences, and notification settings in one place.
        </p>
      </header>

      {/* Tabs / Segmented Control */}
      <div className="flex overflow-x-auto no-scrollbar gap-2 mb-10 pb-2">
        {["profile", "security", "billing", "notifications"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-full text-sm font-bold capitalize transition-all duration-300 whitespace-nowrap ${
              activeTab === tab
                ? "bg-primary text-on-primary shadow-lg shadow-primary/20 scale-105"
                : "bg-surface-container-high/50 text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Personal Info Card (Premium Notebook Vibe) */}
          <section className="bg-white/60 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_40px_rgba(142,78,20,0.05)] border border-white/60 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-primary/20 group-hover:bg-primary transition-colors duration-500"></div>

            <h2 className="text-2xl font-bold font-headline mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-xl">person</span>
              Personal Information
            </h2>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 ml-2 font-label">First Name</label>
                  <input
                    type="text"
                    defaultValue="Rahul"
                    className="w-full px-5 py-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-body text-on-surface shadow-inner"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 ml-2 font-label">Last Name</label>
                  <input
                    type="text"
                    defaultValue="Sharma"
                    className="w-full px-5 py-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-body text-on-surface shadow-inner"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 ml-2 font-label">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    defaultValue="rahul.sharma@example.com"
                    className="w-full pl-5 pr-24 py-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-body text-on-surface shadow-inner"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                    Verified
                  </span>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button className="px-8 py-4 bg-on-surface text-surface rounded-2xl font-bold hover:bg-primary transition-colors shadow-lg shadow-on-surface/10">
                  Save Changes
                </button>
              </div>
            </div>
          </section>

          {/* Security Card */}
          <section className="bg-white/60 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_40px_rgba(142,78,20,0.05)] border border-white/60">
            <h2 className="text-2xl font-bold font-headline mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary bg-secondary/10 p-2 rounded-xl">shield_lock</span>
              Security
            </h2>

            <div className="flex flex-col md:flex-row justify-between items-center gap-6 p-6 bg-surface-container-lowest rounded-[2rem] border border-outline-variant/20 shadow-sm">
              <div>
                <h3 className="font-bold text-lg">Password</h3>
                <p className="text-sm text-on-surface-variant mt-1">Last changed 3 months ago</p>
              </div>
              <button className="w-full md:w-auto px-6 py-3 border-2 border-outline-variant/30 rounded-xl font-bold text-on-surface hover:bg-surface-container transition-colors">
                Update Password
              </button>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-6 p-6 mt-4 bg-surface-container-lowest rounded-[2rem] border border-outline-variant/20 shadow-sm">
              <div>
                <h3 className="font-bold text-lg">Two-Factor Auth</h3>
                <p className="text-sm text-on-surface-variant mt-1">Add an extra layer of security</p>
              </div>
              <button className="w-full md:w-auto px-6 py-3 bg-secondary/10 text-secondary rounded-xl font-bold hover:bg-secondary/20 transition-colors">
                Enable 2FA
              </button>
            </div>
          </section>
        </div>

        {/* Sidebar Widgets (1/3 width) */}
        <div className="space-y-8">
          {/* Profile Completion Widget */}
          <section className="bg-primary text-on-primary p-8 rounded-[2.5rem] shadow-xl shadow-primary/20 relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-white/10 rounded-full blur-2xl"></div>

            <h3 className="font-bold font-headline text-xl mb-2 relative z-10">Profile Setup</h3>
            <p className="text-on-primary/80 text-sm mb-6 relative z-10">You're almost there! Complete your profile to get better matches.</p>

            <div className="relative z-10">
              <div className="flex justify-between text-sm font-bold mb-2">
                <span>80%</span>
                <span>Complete</span>
              </div>
              <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full w-[80%]"></div>
              </div>
            </div>
          </section>

          {/* Delete Account Widget */}
          <section className="bg-error/5 p-8 rounded-[2.5rem] border border-error/10 text-center">
            <div className="w-12 h-12 bg-error/10 text-error rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <h3 className="font-bold text-error mb-2">Danger Zone</h3>
            <p className="text-sm text-on-surface-variant mb-6">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="w-full px-4 py-3 text-error font-bold border border-error/30 rounded-xl hover:bg-error hover:text-white transition-colors">
              Delete Account
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default memo(Settings);
