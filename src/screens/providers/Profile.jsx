import React, { memo } from "react";
import Sidebar from "../../components/layout/sidebar/Sidebar";
import ProfileEditor from "../../components/common/ProfileEditor";
import { useNavigate } from "react-router-dom";
import constants from "../../helpers/constants";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";

const ProviderProfile = () => {
  const navigate = useNavigate();

  const initialData = {
    username: "Chef Amara",
    email: "amara.kitchen@example.com",
    phone: "+91 87654 32109",
    location: "Sunrise Avenue, San Francisco, CA",
  };

  const handleSave = (data) => {
    // Save Provider Profile data to backend API (placeholder to be integrated)
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      {/* Immersive Organic Background Base */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </div>

      <Sidebar
        navItems={PROVIDER_NAV_ITEMS}
        activeTab="" // Not in nav items, but it's part of the dashboard
        onTabChange={(id) => handleProviderTabChange(navigate, id)}
      />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px] flex flex-col">
        <div className="max-w-4xl mx-auto w-full p-6 lg:p-10 flex-grow flex flex-col">
          <header className="mb-12 pt-12 lg:pt-0">
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-3">
              Kitchen <span className="italic font-serif text-primary">Profile</span>
            </h1>
            <p className="text-on-surface-variant font-body text-lg max-w-2xl">
              Manage your personal chef details and security settings. These details help us verify your identity and communicate important updates.
            </p>
          </header>

          <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-8 md:p-12 shadow-[0_20px_40px_rgba(142,78,20,0.03)] border border-white relative overflow-hidden">
            {/* Subtle accent glow */}
            <div className="absolute top-[-5%] right-[-5%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="relative z-10">
              <ProfileEditor initialData={initialData} onSave={handleSave} isUser={false} title="Profile Details" />
            </div>
          </div>

          <div className="mt-10 flex justify-center pb-12">
            <button
              onClick={() => navigate(constants.route.providerOverview)}
              className="flex items-center gap-2 text-primary font-bold hover:bg-primary/5 px-6 py-3 rounded-full transition-colors group"
            >
              <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
              Back to Dashboard
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default memo(ProviderProfile);
