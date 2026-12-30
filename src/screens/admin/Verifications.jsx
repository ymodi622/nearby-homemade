import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../Context";
import constants from "../../helpers/constants";
import { apiClient, queryClient, queryKeys, useApiQuery } from "../../helpers/queries";
import { AdminReviewsPanel, AdminSettlementsPanel, AdminSupportPanel } from "./AdminOpsPanels";

const CONSOLE_TABS = [
  { id: "kyc", label: "Kitchen KYC", icon: "verified_user" },
  { id: "support", label: "Support & Disputes", icon: "support_agent" },
  { id: "settlements", label: "Settlements & GST", icon: "account_balance_wallet" },
  { id: "reviews", label: "Review Moderation", icon: "reviews" },
];

const STATUS_TABS = [
  { id: "pending", label: "Pending Review" },
  { id: "verified", label: "Verified" },
  { id: "rejected", label: "Rejected" },
  { id: "suspended", label: "Suspended" },
  { id: "", label: "All Kitchens" },
];

const BADGE_CLASSES = {
  draft: "bg-surface-container-highest text-on-surface-variant",
  pending: "bg-amber-100 text-amber-800",
  verified: "bg-emerald-100 text-emerald-800",
  rejected: "bg-error/10 text-error",
  suspended: "bg-error/10 text-error",
};

const AdminVerifications = () => {
  const navigate = useNavigate();
  const { user, logout, refreshSession } = useAuth();

  const [consoleTab, setConsoleTab] = useState("kyc");
  const [statusFilter, setStatusFilter] = useState("pending");
  const [selectedId, setSelectedId] = useState(null);
  const [decisionReason, setDecisionReason] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [isDeciding, setIsDeciding] = useState(false);

  const [mfaSetup, setMfaSetup] = useState(null);
  const [mfaCode, setMfaCode] = useState("");
  const [mfaMessage, setMfaMessage] = useState("");

  const { data: listData, isLoading: isListLoading } = useApiQuery(
    queryKeys.adminProviders(statusFilter),
    "/admin/providers",
    { params: statusFilter ? { status: statusFilter } : undefined }
  );

  const { data: detailData, isLoading: isDetailLoading } = useApiQuery(
    queryKeys.adminProviderDetail(selectedId),
    `/admin/providers/${selectedId}`,
    { enabled: Boolean(selectedId) }
  );

  const providers = listData?.providers || [];
  const selectedProvider = detailData?.provider;
  const selectedOwner = detailData?.owner;
  const selectedDocs = detailData?.kycDocs || [];

  const handleDecision = async (decision) => {
    if (!selectedId) return;
    setActionError("");
    setActionSuccess("");
    setIsDeciding(true);
    try {
      await apiClient.post(`/admin/providers/${selectedId}/verify`, {
        decision,
        reason: decisionReason.trim() || undefined,
        enableAcceptingOrders: decision === "verified",
      });
      setDecisionReason("");
      setActionSuccess(`Kitchen marked as ${decision}.`);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin", "providers"] }),
        queryClient.invalidateQueries({ queryKey: queryKeys.adminProviderDetail(selectedId) }),
      ]);
    } catch (err) {
      setActionError(err?.message || "Failed to update verification status.");
    } finally {
      setIsDeciding(false);
    }
  };

  const handleStartMfa = async () => {
    setMfaMessage("");
    try {
      const res = await apiClient.post("/auth/admin/mfa/setup", {});
      setMfaSetup(res);
    } catch (err) {
      setMfaMessage(err?.message || "Could not start MFA setup.");
    }
  };

  const handleVerifyMfa = async (e) => {
    e.preventDefault();
    setMfaMessage("");
    try {
      await apiClient.post("/auth/admin/mfa/verify", { totpCode: mfaCode });
      setMfaSetup(null);
      setMfaCode("");
      setMfaMessage("TOTP MFA enabled successfully.");
      await refreshSession();
    } catch (err) {
      setMfaMessage(err?.message || "Invalid TOTP code.");
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-primary">Internal Operations</span>
            <h1 className="text-3xl lg:text-4xl font-extrabold font-headline tracking-tight mt-1">
              Admin & Ops <span className="italic font-serif text-primary">Console</span>
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Signed in as {user?.email || user?.phone} • KYC, Disputes, Weekly GST Settlements & Moderation
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {!user?.totpEnabled && (
              <button
                type="button"
                onClick={handleStartMfa}
                className="px-4 py-2.5 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs uppercase tracking-wider hover:bg-amber-200 transition-colors"
              >
                Enable Admin TOTP MFA
              </button>
            )}
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate(constants.route.login);
              }}
              className="px-4 py-2.5 rounded-xl bg-surface-container-high text-on-surface font-bold text-xs uppercase tracking-wider hover:bg-error/10 hover:text-error transition-colors"
            >
              Sign Out
            </button>
          </div>
        </header>

        {mfaSetup && (
          <section className="mb-6 p-6 rounded-3xl bg-amber-50 border border-amber-200 space-y-4">
            <h2 className="font-bold text-lg">Complete Admin TOTP MFA Enrollment</h2>
            <p className="text-sm text-on-surface-variant">
              Add this secret to Google Authenticator / 1Password, then enter the 6-digit code below:
            </p>
            <div className="p-3 rounded-xl bg-white border font-mono text-sm break-all">
              Secret: <strong>{mfaSetup.secret}</strong>
            </div>
            <form onSubmit={handleVerifyMfa} className="flex flex-wrap gap-3 items-center">
              <input
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="6-digit TOTP"
                className="px-4 py-2.5 rounded-xl border bg-white font-mono tracking-widest"
                required
              />
              <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white font-bold text-sm">
                Verify & Enable
              </button>
            </form>
          </section>
        )}

        {mfaMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-secondary/10 text-secondary text-sm font-semibold">{mfaMessage}</div>
        )}

        {/* Filter Tabs */}
        {/* Top Console Switcher */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CONSOLE_TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setConsoleTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all ${
                consoleTab === tab.id
                  ? "bg-on-surface text-white shadow-md"
                  : "bg-white text-on-surface-variant border border-outline-variant/20 hover:border-primary/40"
              }`}
            >
              <span className="material-symbols-outlined text-base">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {consoleTab === "support" && <AdminSupportPanel />}
        {consoleTab === "settlements" && <AdminSettlementsPanel />}
        {consoleTab === "reviews" && <AdminReviewsPanel />}

        {consoleTab === "kyc" && (
          <>
            <div className="flex flex-wrap gap-2 mb-6">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setStatusFilter(tab.id);
                setSelectedId(null);
              }}
              className={`px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all ${
                statusFilter === tab.id
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Queue List */}
          <div className="lg:col-span-5 space-y-3">
            {isListLoading ? (
              <div className="p-8 rounded-3xl bg-surface-container-low text-center text-sm text-on-surface-variant">
                Loading kitchens...
              </div>
            ) : providers.length === 0 ? (
              <div className="p-8 rounded-3xl bg-surface-container-low text-center text-sm text-on-surface-variant">
                No kitchens found in this queue.
              </div>
            ) : (
              providers.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setActionError("");
                    setActionSuccess("");
                  }}
                  className={`w-full text-left p-5 rounded-3xl border-2 transition-all ${
                    selectedId === item.id
                      ? "bg-white border-primary shadow-md"
                      : "bg-surface-container-low border-transparent hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-lg text-on-surface">{item.kitchenName}</h3>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        BADGE_CLASSES[item.verificationStatus] || BADGE_CLASSES.draft
                      }`}
                    >
                      {item.verificationStatus}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    {item.city || "City N/A"} • {item.pincode || "Pincode N/A"} • {item.kycDocCount} KYC docs
                  </p>
                  <p className="text-xs font-mono text-on-surface-variant mt-1">
                    FSSAI: {item.fssaiNumber || "Not provided"}
                  </p>
                </button>
              ))
            )}
          </div>

          {/* Detail Inspector */}
          <div className="lg:col-span-7">
            {!selectedId ? (
              <div className="p-12 rounded-3xl bg-surface-container-low text-center text-on-surface-variant">
                <span className="material-symbols-outlined text-4xl mb-2">fact_check</span>
                <p className="font-semibold">Select a kitchen from the queue to inspect FSSAI & KYC documents.</p>
              </div>
            ) : isDetailLoading ? (
              <div className="p-12 rounded-3xl bg-surface-container-low text-center text-on-surface-variant">
                Loading kitchen details and 60-second signed document URLs...
              </div>
            ) : selectedProvider ? (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-outline-variant/20 shadow-sm space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant/20 pb-5">
                  <div>
                    <h2 className="text-2xl font-extrabold">{selectedProvider.kitchenName}</h2>
                    <p className="text-sm text-on-surface-variant mt-1">
                      Owner: {selectedOwner?.fullName || "Unnamed"} ({selectedOwner?.phone})
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
                      BADGE_CLASSES[selectedProvider.verificationStatus] || BADGE_CLASSES.draft
                    }`}
                  >
                    {selectedProvider.verificationStatus}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-2xl bg-surface-container-low">
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">FSSAI Number</p>
                    <p className="font-mono font-bold mt-1">{selectedProvider.fssaiNumber || "Missing"}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-container-low">
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">FSSAI Expiry</p>
                    <p className="font-bold mt-1">{selectedProvider.fssaiExpiryDate || "Missing"}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-surface-container-low sm:col-span-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Address</p>
                    <p className="font-medium mt-1">
                      {selectedProvider.addressLine}, {selectedProvider.city} - {selectedProvider.pincode}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant mb-3">
                    Uploaded KYC Documents (60s Signed Links)
                  </h3>
                  {selectedDocs.length === 0 ? (
                    <p className="text-sm text-on-surface-variant">No documents uploaded yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {selectedDocs.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-surface-container-low"
                        >
                          <div>
                            <p className="text-sm font-bold uppercase">{doc.docType.replace(/_/g, " ")}</p>
                            <p className="text-xs text-on-surface-variant truncate max-w-xs">{doc.storageKey}</p>
                          </div>
                          {doc.signedUrl ? (
                            <a
                              href={doc.signedUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors"
                            >
                              Inspect File
                            </a>
                          ) : (
                            <span className="text-xs text-on-surface-variant">Unavailable</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {actionError && (
                  <div className="p-3.5 rounded-2xl bg-error/10 text-error text-sm font-semibold">{actionError}</div>
                )}
                {actionSuccess && (
                  <div className="p-3.5 rounded-2xl bg-emerald-100 text-emerald-800 text-sm font-semibold">
                    {actionSuccess}
                  </div>
                )}

                <div className="space-y-3 pt-4 border-t border-outline-variant/20">
                  <label className="block text-xs font-black uppercase tracking-widest text-on-surface-variant">
                    Review Note / Rejection Reason
                  </label>
                  <textarea
                    value={decisionReason}
                    onChange={(e) => setDecisionReason(e.target.value)}
                    rows={2}
                    placeholder="Required when rejecting or suspending a kitchen..."
                    className="w-full rounded-2xl border-2 border-outline-variant/20 p-3 text-sm outline-none focus:border-primary"
                  />
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled={isDeciding}
                      onClick={() => handleDecision("verified")}
                      className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 disabled:opacity-60"
                    >
                      Approve & Verify
                    </button>
                    <button
                      type="button"
                      disabled={isDeciding}
                      onClick={() => handleDecision("rejected")}
                      className="px-6 py-3 rounded-2xl bg-error text-white font-bold text-sm hover:opacity-90 disabled:opacity-60"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      disabled={isDeciding}
                      onClick={() => handleDecision("suspended")}
                      className="px-6 py-3 rounded-2xl bg-surface-container-highest text-on-surface font-bold text-sm hover:bg-error/10 hover:text-error disabled:opacity-60"
                    >
                      Suspend
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
};

export default memo(AdminVerifications);
