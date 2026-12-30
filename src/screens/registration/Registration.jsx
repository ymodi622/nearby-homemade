import { memo, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../Context";
import constants from "../../helpers/constants";
import { injectAssets } from "../../helpers/injectAssets";
import { apiClient } from "../../helpers/queries";

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [role, setRole] = useState("consumer"); // "consumer" | "provider"
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [dpdpConsent, setDpdpConsent] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [devOtpHint, setDevOtpHint] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    injectAssets();
  }, []);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!dpdpConsent) {
      setError("Please accept the privacy consent to create your account.");
      return;
    }
    setError("");
    setStatusMessage("");
    setIsSubmitting(true);
    try {
      const res = await apiClient.post("/auth/otp/send", { phone });
      setOtpSent(true);
      setDevOtpHint(res?.devOtp || "");
      setStatusMessage(`OTP sent to ${res?.phone || phone}. Enter the 6-digit code below.`);
    } catch (err) {
      setError(err?.message || "Failed to send OTP. Please verify your mobile number.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifySignup = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const res = await apiClient.post("/auth/otp/verify", {
        phone,
        otp,
        role,
        fullName: fullName.trim() || undefined,
        dpdpConsent,
      });
      login(res.user);
      if (res.user?.role === "provider") {
        navigate(constants.route.businessDetails, { replace: true });
      } else {
        navigate(constants.route.userOnboarding, { replace: true });
      }
    } catch (err) {
      setError(err?.message || "Invalid or expired OTP.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center font-manrope overflow-hidden bg-surface selection:bg-primary/20 selection:text-primary">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-primary-container/40 rounded-full blur-[120px] mix-blend-multiply animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-[0%] -left-[10%] w-[70%] h-[70%] bg-secondary-container/30 rounded-full blur-[150px] mix-blend-multiply animate-[pulse_10s_ease-in-out_infinite_1s]"></div>
        <div className="absolute top-[40%] right-[30%] w-[40%] h-[40%] bg-white/50 rounded-full blur-[100px] mix-blend-overlay"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-texture-stardust mix-blend-overlay"></div>
      </div>

      <button
        type="button"
        onClick={() => navigate(constants.route.root)}
        className="absolute top-6 left-6 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-on-surface hover:bg-white/40 hover:scale-105 transition-all duration-300 shadow-sm"
      >
        <span className="material-symbols-outlined text-xl">arrow_back</span>
      </button>

      <main className="relative z-10 w-full max-w-[500px] p-6 sm:p-10 md:p-12 mx-4 my-8 bg-surface/70 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_30px_60px_rgba(142,78,20,0.15)] border border-white/50">
        <div className="flex justify-center mb-6">
          <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-primary-container rounded-2xl shadow-lg shadow-primary/20 transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <span className="material-symbols-outlined text-white text-2xl font-light">restaurant</span>
          </div>
        </div>

        <div className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-on-surface font-headline tracking-tight mb-2">Create Account</h1>
          <p className="text-on-surface-variant font-body text-sm sm:text-base">Join Nearby-Homemade with quick mobile OTP verification.</p>
        </div>

        {/* Role Toggle */}
        <div className="relative flex p-1 bg-white/40 backdrop-blur-sm border border-white/50 rounded-full mb-6 shadow-inner">
          <div
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full shadow-md transition-all duration-500 ease-out"
            style={{
              transform: role === "consumer" ? "translateX(0)" : "translateX(calc(100% + 8px))",
            }}
          ></div>
          <button
            type="button"
            disabled={otpSent}
            onClick={() => setRole("consumer")}
            className={`relative flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 rounded-full transition-colors duration-300 z-10 ${
              role === "consumer" ? "text-on-primary" : "text-on-surface hover:text-primary"
            }`}
          >
            <span className="material-symbols-outlined text-lg">lunch_dining</span> Customer
          </button>
          <button
            type="button"
            disabled={otpSent}
            onClick={() => setRole("provider")}
            className={`relative flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 rounded-full transition-colors duration-300 z-10 ${
              role === "provider" ? "text-on-primary" : "text-on-surface hover:text-primary"
            }`}
          >
            <span className="material-symbols-outlined text-lg">storefront</span> Kitchen Partner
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

        <form onSubmit={otpSent ? handleVerifySignup : handleSendOtp} className="space-y-5">
          <div className="group relative">
            <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant/80 mb-2 ml-2 font-label">
              Full Name
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-on-surface-variant/50 text-xl">person</span>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full pl-12 pr-5 py-3.5 bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all text-on-surface placeholder:text-on-surface-variant/40 shadow-inner font-body"
                placeholder={role === "provider" ? "e.g. Meena Ben Patel" : "e.g. Aarav Sharma"}
                type="text"
              />
            </div>
          </div>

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
                className="w-full pl-14 pr-5 py-3.5 bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all text-on-surface placeholder:text-on-surface-variant/40 shadow-inner font-body disabled:opacity-70"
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
                  }}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Edit number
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
                  className="w-full pl-12 pr-5 py-3.5 bg-white/60 backdrop-blur-sm border border-white/40 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all text-on-surface tracking-[0.35em] font-bold text-lg shadow-inner"
                  placeholder="••••••"
                  type="text"
                />
              </div>
            </div>
          )}

          <label className="flex items-start gap-3 text-xs text-on-surface-variant cursor-pointer px-1">
            <input
              type="checkbox"
              checked={dpdpConsent}
              onChange={(e) => setDpdpConsent(e.target.checked)}
              className="mt-0.5 rounded text-primary focus:ring-primary"
            />
            <span>
              I consent to Nearby-Homemade processing my mobile number and kitchen/delivery details under the DPDP Act 2023 for meal subscriptions and verification.
            </span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative w-full overflow-hidden bg-primary text-on-primary font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <span className="relative z-10 font-label tracking-wide text-base">
              {isSubmitting ? "Please wait..." : otpSent ? "Verify & Create Account" : "Send Verification OTP"}
            </span>
            <span className="material-symbols-outlined relative z-10 group-hover:translate-x-1 transition-transform">east</span>
          </button>
        </form>

        <p className="text-center text-sm text-on-surface-variant font-body mt-6">
          Already have an account?{" "}
          <Link className="text-primary font-bold hover:text-primary-container hover:underline transition-colors" to={constants.route.login}>
            Login here
          </Link>
        </p>
      </main>
    </div>
  );
};

export default memo(Signup);
