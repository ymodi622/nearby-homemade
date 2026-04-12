import { memo,  useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

function injectAssets() {
  if (!document.getElementById('tailwind-cdn')) {
    const s = document.createElement('script');
    s.id = 'tailwind-cdn';
    s.src = 'https://cdn.tailwindcss.com?plugins=forms,container-queries';
    s.onload = () => {
      if (window.tailwind) window.tailwind.config = tailwindConfig();
    };
    document.head.appendChild(s);
  }
  if (!document.getElementById('manrope-font')) {
    const l = document.createElement('link');
    l.id = 'manrope-font';
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap';
    document.head.appendChild(l);
  }
  if (!document.getElementById('material-icons')) {
    const l = document.createElement('link');
    l.id = 'material-icons';
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap';
    document.head.appendChild(l);
  }
  if (!document.getElementById('tiffin-styles')) {
    const style = document.createElement('style');
    style.id = 'tiffin-styles';
    style.textContent = `
      body { font-family: 'Manrope', sans-serif; }
      .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      .saffron-gradient { background: linear-gradient(135deg, #8E4E14 0%, #F4A261 100%); }
      .signature-glow { background: linear-gradient(135deg, #8E4E14 0%, #F4A261 100%); }
    `;
    document.head.appendChild(style);
  }
}

function tailwindConfig() {
  return {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          'on-surface-variant': '#534439',
          'surface-container-high': '#eee7df',
          surface: '#fff8f1',
          'surface-container-lowest': '#ffffff',
          'on-background': '#1e1b17',
          'primary-fixed-dim': '#ffb780',
          'primary-fixed': '#ffdcc4',
          background: '#fff8f1',
          'on-secondary': '#ffffff',
          'surface-container-low': '#f9f3eb',
          'on-secondary-container': '#007166',
          'surface-variant': '#e8e1da',
          'on-primary': '#ffffff',
          secondary: '#006a60',
          'surface-container': '#f4ede5',
          'on-surface': '#1e1b17',
          primary: '#8e4e14',
          outline: '#867468',
          'on-primary-container': '#6f3800',
          'on-tertiary': '#ffffff',
          'on-error': '#ffffff',
          'outline-variant': '#d8c2b5',
          'primary-container': '#f4a261',
          'surface-container-highest': '#e8e1da',
          tertiary: '#006878',
          'inverse-surface': '#33302b',
          'on-primary-fixed': '#2f1400',
        },
        borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem', xl: '0.75rem', full: '9999px' },
        fontFamily: { headline: ['Manrope'], body: ['Manrope'], label: ['Manrope'] },
      },
    },
  };
}

const Signup = () => {
  const [role, setRole] = useState('customer'); // 'customer' | 'provider'

  useEffect(() => { injectAssets(); }, []);

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col font-manrope">
      <Header />
      <main className="flex-grow flex flex-col md:flex-row h-[calc(100vh-80px)] overflow-hidden">

        {/* Left Side: Editorial */}
        <section className="hidden md:flex md:w-1/2 relative bg-surface-container-low flex-col justify-center px-16 lg:px-24">
          <div className="relative z-10 space-y-8 max-w-lg">
            <div className="flex items-center gap-2 mb-12 opacity-0">
              <span className="text-3xl font-black tracking-tight text-primary">TiffinAI</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-on-surface leading-tight tracking-tight">
              Authentic meals, <br />
              <span className="text-primary-container">curated by AI.</span>
            </h1>
            <p className="text-on-surface-variant leading-relaxed opacity-90">
              Join the community bringing home-cooked warmth to the modern table. Whether
              you're craving nutrition or sharing your kitchen, we curate the perfect match.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="p-6 bg-surface-container-lowest rounded-xl shadow-[0_20px_40px_rgba(30,27,23,0.04)]">
                <span className="material-symbols-outlined text-primary mb-3">restaurant</span>
                <h3 className="font-bold text-lg">Fresh Daily</h3>
                <p className="text-sm text-on-surface-variant">Cooked and delivered within hours.</p>
              </div>
              <div className="p-6 bg-surface-container-lowest rounded-xl shadow-[0_20px_40px_rgba(30,27,23,0.04)]">
                <span className="material-symbols-outlined text-secondary mb-3">verified_user</span>
                <h3 className="font-bold text-lg">Vetted Kitchens</h3>
                <p className="text-sm text-on-surface-variant">Quality and hygiene guaranteed.</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-3/4 h-3/4 opacity-10 pointer-events-none">
            <img
              alt=""
              className="w-full h-full object-cover rounded-tl-[100px]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUSUb2ZlEBKI388id5As9iR4HvO_3gc0GnjOFt9HoPJ-XrGiPHUAK6vwY8FN2nIi25M5eAntgFA03uVDMTHTM7Sr6iHJ4NxKXc4RfPgI-96q0LnGFEw_l1E9wrOCUiJEuiJTqsbNjYeFQPpEoFiktO8kj7fQoyQrSArafdAKTNzHGHjw1TnlELKm3BV6TMG3vfjLhUWffEqFLtp_V4wKTnvOGD4kDTJ5UKnAOUAP5Ke5SaUj8dXOBF_mjDItxvJzPS8MHEtO9t93SQ"
            />
          </div>
        </section>

        {/* Right Side: Signup Form */}
        <section className="flex-1 flex items-center justify-center bg-surface p-6 md:p-12 lg:p-24 overflow-y-auto">
          <div className="w-full max-w-md space-y-10">
            <div className="md:hidden flex justify-center mb-8 opacity-0">
              <span className="text-2xl font-black text-primary">TiffinAI</span>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-on-surface tracking-tight">Create your account</h2>
              <p className="mt-2 text-on-surface-variant">Start your journey with TiffinAI today.</p>
            </div>

            {/* Role Toggle */}
            <div className="bg-surface-container p-1 rounded-xl flex">
              <button
                onClick={() => setRole('customer')}
                className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  role === 'customer'
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant font-medium hover:bg-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">person</span>
                I'm a Customer
              </button>
              <button
                onClick={() => setRole('provider')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                  role === 'provider'
                    ? 'bg-surface-container-lowest text-on-surface font-bold shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">storefront</span>
                I'm a Provider
              </button>
            </div>

            {/* Form */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 ml-1">
                    Email Address
                  </label>
                  <input
                    className="w-full px-5 py-4 bg-surface-container-high border-none rounded-xl focus:ring-2 focus:ring-primary-container transition-all text-on-surface placeholder:text-outline-variant/60"
                    placeholder="name@example.com"
                    type="email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 ml-1">
                    Password
                  </label>
                  <input
                    className="w-full px-5 py-4 bg-surface-container-high border-none rounded-xl focus:ring-2 focus:ring-primary-container transition-all text-on-surface placeholder:text-outline-variant/60"
                    placeholder="••••••••"
                    type="password"
                  />
                </div>
              </div>
              <button className="w-full saffron-gradient text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                Create Account
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-outline-variant/20"></div>
              <span className="flex-shrink mx-4 text-xs font-bold text-outline-variant uppercase tracking-widest">
                or continue with
              </span>
              <div className="flex-grow border-t border-outline-variant/20"></div>
            </div>

            <button className="w-full flex items-center justify-center gap-3 px-5 py-4 border-2 border-outline-variant/20 rounded-xl hover:bg-surface-container-low transition-colors font-semibold text-on-surface">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google
            </button>

            <p className="text-center text-sm text-on-surface-variant">
              Already have an account?{' '}
              <a className="text-primary font-bold hover:underline" href="#">Login here</a>
            </p>
          </div>
        </section>
      </main>

      <Footer variant="minimal" />
    </div>
  );
}
export default memo(Signup);
