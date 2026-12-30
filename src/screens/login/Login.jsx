import { memo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { ROLES, useAuth } from "../../Context";
import constants from "../../helpers/constants";
import { apiClient } from "../../helpers/queries";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [mode, setMode] = useState("otp"); // "otp" | "admin"
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [devOtpHint, setDevOtpHint] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const redirectAfterLogin = (user) => {
    const requestedPath = location.state?.from?.pathname;
    if (requestedPath && requestedPath !== constants.route.login) {
      navigate(requestedPath, { replace: true });
      return;
    }

    if (user?.role === ROLES.ADMIN) {
      navigate(constants.route.adminVerifications, { replace: true });
    } else if (user?.role === ROLES.PROVIDER) {
      navigate(user?.provider ? constants.route.providerOverview : constants.route.businessDetails, { replace: true });
    } else {
      navigate(constants.route.discovery, { replace: true });
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setStatusMessage("");
    setIsSubmitting(true);
    try {
      const res = await apiClient.post("/auth/otp/send", { phone });
      setOtpSent(true);
      setDevOtpHint(res?.devOtp || "");
      setStatusMessage(`OTP sent to ${res?.phone || phone}. Valid for 5 minutes.`);
    } catch (err) {
      setError(err?.message || "Could not send OTP. Please check your mobile number.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const res = await apiClient.post("/auth/otp/verify", { phone, otp });
      login(res.user);
      redirectAfterLogin(res.user);
    } catch (err) {
      setError(err?.message || "Invalid or expired OTP.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const payload = {
        email: email.trim(),
        password,
        ...(totpCode.trim() ? { totpCode: totpCode.trim() } : {}),
      };
      const res = await apiClient.post("/auth/admin/login", payload);
      login(res.user);
      redirectAfterLogin(res.user);
    } catch (err) {
      setError(err?.message || "Admin sign-in failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center font-manrope overflow-hidden bg-surface selection:bg-primary/20 selection:text-primary">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-primary-container/40 rounded-full blur-[120px] mix-blend-multiply animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-[0%] right-[0%] w-[70%] h-[70%] bg-secondary-container/30 rounded-full blur-[150px] mix-blend-multiply animate-[pulse_10s_ease-in-out_infinite_1s]"></div>
        <div className="absolute top-[30%] left-[30%] w-[40%] h-[40%] bg-white/40 rounded-full blur-[100px] mix-blend-overlay"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-texture-stardust mix-blend-overlay"></div>
      </div>

      <button
        type="button"
        onClick={() => navigate(constants.route.root)}
        className="absolute top-6 left-6 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-on-surface hover:bg-white/40 hover:scale-105 transition-all duration-300 shadow-sm"
      >
        <span className="material-symbols-outlined text-xl">arrow_back</span>
      </button>

      <main className="relative z-10 w-full max-w-[480px] p-6 sm:p-10 md:p-12 mx-4 bg-surface/70 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_30px_60px_rgba(142,78,20,0.15)] border border-white/50">
        <div className="flex justify-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary-container rounded-2xl shadow-lg shadow-primary/20 transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <span className="material-symbols-outlined text-white text-3xl font-light">local_dining</span>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-on-surface font-headline tracking-tight mb-2">Welcome Back</h1>
          <p className="text-on-surface-variant font-body text-sm sm:text-base">
            Sign in for your personalized <span className="italic font-serif text-primary">home-cooked tiffin</span>.
          </p>
        </div>

        {/* Auth Mode Switch */}
        <div className="flex p-1 bg-white/40 backdrop-blur-sm border border-white/60 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("otp");
              setError("");
            }}
            className={`flex-1 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
              mode === "otp" ? "bg-primary text-white shadow-sm" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Mobile OTP
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("admin");
              setError("");
            }}
            className={`flex-1 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
              mode === "admin" ? "bg-primary text-white shadow-sm" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Admin / Ops
          </button>
        </div>

        {error && (
          <div className="mb-5 p-4 rounded-2xl bg-error/10 border border-error/20 text-error text-sm font-semibold">
            {error}
          </div>
        )}

        {statusMessage && (
          <div className="mb-5 p-4 rounded-2xl bg-secondary/10 border border-secondary/20 text-secondary text-sm font-semibold">
            <p>{statusMessage}</p>
            {devOtpHint && <p className="mt-1 text-xs font-mono">Dev OTP: {devOtpHint}</p>}
          </div>
        )}

        {mode === "otp" ? (
          <form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="space-y-5">
            <div className="group relative">
              <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant/80 mb-2 ml-2 font-label">
                Indian Mobile Number
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-sm font-bold text-on-surface-variant">+91</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={otpSent}
                  required
                  className="w-full pl-14 pr-5 py-4 bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all text-on-surface placeholder:text-on-surface-variant/40 shadow-inner font-body disabled:opacity-70"
                  placeholder="98765 43210"
                  type="tel"
                />
              </div>
            </div>

            {otpSent && (
              <div className="group relative">
                <div className="flex justify-between items-center mb-2 mx-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant/80 font-label">
                    6-Digit OTP
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtp("");
                      setDevOtpHint("");
                      setStatusMessage("");
                    }}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Change number
                  </button>
                </div>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-4 text-on-surface-variant/50 text-xl">pin</span>
                  <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    required
                    inputMode="numeric"
                    maxLength={6}
                    className="w-full pl-12 pr-5 py-4 bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all text-on-surface tracking-[0.35em] font-bold text-lg shadow-inner"
                    placeholder="••••••"
                    type="text"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full overflow-hidden bg-primary text-on-primary font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <span className="relative z-10 font-label tracking-wide text-base">
                {isSubmitting ? "Please wait..." : otpSent ? "Verify & Sign In" : "Send OTP"}
              </span>
              <span className="material-symbols-outlined relative z-10 group-hover:translate-x-1 transition-transform">east</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleAdminLogin} className="space-y-5">
            <div className="group relative">
              <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant/80 mb-2 ml-2 font-label">
                Admin Email
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-on-surface-variant/50 text-xl">mail</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-5 py-4 bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all text-on-surface shadow-inner font-body"
                  placeholder="ops@nearbyhomemade.in"
                  type="email"
                />
              </div>
            </div>

            <div className="group relative">
              <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant/80 mb-2 ml-2 font-label">
                Password
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-on-surface-variant/50 text-xl">lock</span>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-5 py-4 bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all text-on-surface shadow-inner font-body"
                  placeholder="••••••••"
                  type="password"
                />
              </div>
            </div>

            <div className="group relative">
              <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant/80 mb-2 ml-2 font-label">
                TOTP Authenticator Code (if MFA enabled)
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-on-surface-variant/50 text-xl">security</span>
                <input
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  inputMode="numeric"
                  maxLength={6}
                  className="w-full pl-12 pr-5 py-4 bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all text-on-surface tracking-[0.25em] font-bold shadow-inner"
                  placeholder="6-digit code"
                  type="text"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full overflow-hidden bg-primary text-on-primary font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <span className="relative z-10 font-label tracking-wide text-base">
                {isSubmitting ? "Signing In..." : "Sign In to Ops Console"}
              </span>
              <span className="material-symbols-outlined relative z-10">shield_person</span>
            </button>
          </form>
        )}

        <p className="text-center text-sm text-on-surface-variant font-body mt-8">
          New to TiffinAI?{" "}
          <Link className="text-primary font-bold hover:text-primary-container hover:underline transition-colors" to={constants.route.registration}>
            Create an account
          </Link>
        </p>
      </main>
    </div>
  );
};

export default memo(Login);
