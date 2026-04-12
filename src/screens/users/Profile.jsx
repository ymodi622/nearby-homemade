import React, { memo,  useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/sidebar/Sidebar';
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

const USER_NAV_ITEMS = [
  { id: 'profile', icon: 'person_edit', label: 'Edit Profile' },
  { id: 'preferences', icon: 'tune', label: 'Meal Preferences' },
  // { id: 'orders', icon: 'receipt_long', label: 'My Orders' },
];

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const navigate = useNavigate();

  useEffect(() => { 
    injectAssets(); 
  }, []);

  const handleTabChange = (id) => {
    setActiveTab(id);
    if (id === 'preferences') {
      navigate(constants.route.preferences);
    }
    // Handle other tabs if needed
  };

  const initialData = {
    username: 'Arjun Sharma',
    email: 'arjun.sharma@example.com',
    phone: '+91 98765 43210',
    location: 'Downtown, San Francisco, CA'
  };

  const handleSave = (data) => {
    console.log('Saving User Profile:', data);
    // Add API logic here
  };

  return (
    <div className="bg-surface text-on-surface flex min-h-screen">
      {/* Sidebar for Navigation */}
      <Sidebar 
        navItems={USER_NAV_ITEMS}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        subtitle="User Account"
        logoText="TiffinAI"
      />

      {/* Main Content Area */}
      <div className="flex-grow ml-64 flex flex-col min-h-screen">
        <Header 
          showLogo={false}
          navItems={[]}
          rightAddon={
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-surface-container/50 px-4 py-2 rounded-full text-xs font-semibold text-on-surface-variant border border-outline-variant/10">
                <span className="material-symbols-outlined text-primary text-sm">location_on</span>
                <span>Downtown, San Francisco</span>
              </div>
              <div 
                onClick={() => navigate(constants.route.userProfile)}
                className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors"
              >
                <img
                  className="w-full h-full object-cover"
                  alt="User avatar"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCADYCbz3js_MNrTmWfgWvsOUPMu5dav0oVNgZ6bfQYjnCQvh2HFoNogKR5fyX0CnwT4damfqIL39oMJpgNmZ8yiUh9D5Xebg7R62XCJkYbpsLzUcTWvb0ZJYc9d403_qX-dAw90Ryc5FPCCJl9LWhhBWO7kiiEk4MkW75j8WY0kbiSLj_BrZXp8uV70wkiE9RXzpwsBJQTziGs7igjoEk0IpH0OnV500ECgyxHAPHBLDEy50w273behgnLi5A5BEC5pXtTCPs5S_hi"
                />
              </div>
            </div>
          }
        />

        <main className="flex-grow p-8 md:p-12 flex justify-center items-start">
          <ProfileEditor 
            initialData={initialData}
            onSave={handleSave}
            isUser={true}
            title="Account Settings"
          />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default memo(UserProfile);
