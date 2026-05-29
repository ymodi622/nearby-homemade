import { memo, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';

// Import newly extracted components
import Hero from './components/Hero';
import Process from './components/Process';
import FeaturesBento from './components/FeaturesBento';
import MatchHighlight from './components/MatchHighlight';
import FeaturedProviders from './components/FeaturedProviders';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';

const Landing = () => {
  const navigate = useNavigate();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary">
      <Header 
        navItems={[
          { label: 'How it Works', href: '#how-it-works' },
          { label: 'Features', href: '#features' },
          { label: 'Providers', href: '#providers' }
        ]}
        actions={[
          { label: 'Login', onClick: () => navigate(constants.route.login), variant: 'text' },
          { label: 'Signup', onClick: () => navigate(constants.route.registration), variant: 'primary' }
        ]}
      />

      <main className="overflow-hidden">
        <Hero />
        
        <Process />
        
        <div id="features">
          <FeaturesBento />
        </div>
        
        <MatchHighlight />
        
        <div id="providers">
          <FeaturedProviders />
        </div>
        
        <Testimonials />
        
        <CTA />
      </main>

      <Footer 
        sections={[
          {
            title: "Platform",
            links: [
              { label: "Discover", href: constants.route.discovery },
              { label: "Become a Provider", href: constants.route.providerOnboarding },
              { label: "Pricing", href: "#" }
            ]
          },
          {
            title: "Legal",
            links: [
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
              { label: "Cookie Policy", href: "#" }
            ]
          },
          {
            title: "Contact",
            links: [
              { label: "hello@tiffinai.com", href: "mailto:hello@tiffinai.com" }
            ]
          }
        ]}
      />
    </div>
  );
};

export default memo(Landing);
