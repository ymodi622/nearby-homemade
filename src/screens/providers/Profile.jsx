import React, { memo,  useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import ProfileEditor from '../../components/common/ProfileEditor';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';

function injectAssets() {
  if (!document.getElementById('manrope-font')) {
    const l = document.createElement('link');
    l.id = 'manrope-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap';
    document.head.appendChild(l);
  }
}

const ProviderProfile = () => {
  const navigate = useNavigate();

  useEffect(() => { 
    injectAssets(); 
  }, []);

  const initialData = {
    username: 'Chef Amara',
    email: 'amara.kitchen@example.com',
    phone: '+91 87654 32109',
    location: 'Sunrise Avenue, San Francisco, CA'
  };

  const handleSave = (data) => {
    console.log('Saving Provider Profile:', data);
    // Add API logic here
  };

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      {/* Standard Header instead of Sidebar Layout */}
      <Header 
        navItems={[]}
        rightAddon={
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full bg-surface-container-high text-on-surface-variant hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div 
              onClick={() => navigate(constants.route.providerProfile)}
              className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors"
            >
              <img
                className="w-full h-full object-cover"
                alt="Chef Amara"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD6d_g2pglsKuIoRUjNkM434B6auqSqhvgtCwYO0iRKW31aNO9j5dhcrn2gsYM4MORIzziZT5W5LeQLys-fXaGVYFMAgLDeU_r6m6j2xQW7yf82p03hrFf6Ei1njnhjJG5d_cza-mMOKgQVipRqLm46Wxy7ntW3zONq334mYu22UPnEdymD1ORvG2u4NlMYWJhtq3ejEloikfFG-7XwWQLtLZQkB0ucVmhdPLBQn47B8D5EtSFytnA6SlDHy5l3PUOoTdJU0TqT0yB"
              />
            </div>
          </div>
        }
      />

      <main className="flex-grow flex flex-col items-center py-12 px-6">
        {/* Editorial Heading for the page */}
        <div className="text-center mb-12 max-w-2xl">
          <h1 className="text-4xl font-black tracking-tight text-on-surface mb-3">Your Kitchen Profile</h1>
          <p className="text-on-surface-variant font-medium">
            Manage your personal chef details and security settings. These details help us verify your identity and communicate important updates.
          </p>
        </div>

        <ProfileEditor 
          initialData={initialData}
          onSave={handleSave}
          isUser={false}
          title="Profile Details"
        />
        
        {/* Quick Back to Dashboard option */}
        <button 
          onClick={() => navigate(constants.route.providerOverview)}
          className="mt-10 flex items-center gap-2 text-primary font-bold hover:underline group"
        >
          <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
          Back to Kitchen Dashboard
        </button>
      </main>

      <Footer />
    </div>
  );
}

export default memo(ProviderProfile);
