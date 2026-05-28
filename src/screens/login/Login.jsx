import { memo,  useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import constants from '../../helpers/constants';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

const Login = () => {
  const navigate = useNavigate();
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
              Welcome back. <br />
              <span className="text-primary-container">Your tiffin awaits.</span>
            </h1>
            <p className="text-on-surface-variant leading-relaxed opacity-90">
              Sign back in to discover today's fresh matches, track your deliveries, and
              continue supporting local home kitchens near you.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="p-6 bg-surface-container-lowest rounded-xl shadow-[0_20px_40px_rgba(30,27,23,0.04)]">
                <span className="material-symbols-outlined text-primary mb-3">local_dining</span>
                <h3 className="font-bold text-lg">Your Matches</h3>
                <p className="text-sm text-on-surface-variant">Pick up where you left off.</p>
              </div>
              <div className="p-6 bg-surface-container-lowest rounded-xl shadow-[0_20px_40px_rgba(30,27,23,0.04)]">
                <span className="material-symbols-outlined text-secondary mb-3">schedule</span>
                <h3 className="font-bold text-lg">Active Plans</h3>
                <p className="text-sm text-on-surface-variant">Manage your subscriptions.</p>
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

        {/* Right Side: Login Form */}
        <section className="flex-1 flex items-center justify-center bg-surface p-6 md:p-12 lg:p-24 overflow-y-auto">
          <div className="w-full max-w-md space-y-10">
            <div className="md:hidden flex justify-center mb-8 opacity-0">
              <span className="text-2xl font-black text-primary">TiffinAI</span>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-on-surface tracking-tight">Login to your account</h2>
              <p className="mt-2 text-on-surface-variant">Good to have you back.</p>
            </div>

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
                  <div className="flex justify-between items-center mb-2 ml-1">
                    <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Password
                    </label>
                    <a className="text-xs font-bold text-primary hover:underline" href="#">
                      Forgot password?
                    </a>
                  </div>
                  <input
                    className="w-full px-5 py-4 bg-surface-container-high border-none rounded-xl focus:ring-2 focus:ring-primary-container transition-all text-on-surface placeholder:text-outline-variant/60"
                    placeholder="••••••••"
                    type="password"
                  />
                </div>
              </div>
              <button 
                onClick={() => navigate(constants.route.discovery)}
                className="w-full saffron-gradient text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                Login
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
              Don't have an account?{' '}
              <a className="text-primary font-bold hover:underline" href="#">Sign up here</a>
            </p>
          </div>
        </section>
      </main>

      <Footer variant="minimal" />
    </div>
  );
}
export default memo(Login);
