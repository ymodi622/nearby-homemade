import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";

import StepWizard from "../../components/common/StepWizard";
import constants from "../../helpers/constants";
import { apiClient, queryClient, queryKeys, useApiQuery } from "../../helpers/queries";

const STEPS = [
  { id: "registration", title: "Registration", icon: "1" },
  { id: "business", title: "Business Details", icon: "2" },
  { id: "verification", title: "Verification", icon: "3" },
];

const DOC_SLOTS = [
  {
    docType: "fssai",
    title: "FSSAI Registration Certificate",
    description: "Required by Indian food safety law. Upload PDF or clear photo of your 14-digit FSSAI certificate.",
    icon: "verified_user",
    required: true,
    accept: "image/jpeg,image/png,image/webp,application/pdf",
  },
  {
    docType: "pan",
    title: "Government ID (PAN / Aadhaar)",
    description: "Upload a clear copy of your PAN or Aadhaar card for kitchen partner identity verification.",
    icon: "badge",
    required: true,
    accept: "image/jpeg,image/png,image/webp,application/pdf",
  },
  {
    docType: "kitchen_hygiene_photo",
    title: "Kitchen Hygiene Photos",
    description: "Upload clear photos of your cooking platform, utensil cleanliness, and packaging area.",
    icon: "photo_camera",
    required: true,
    accept: "image/jpeg,image/png,image/webp",
  },
  {
    docType: "bank_proof",
    title: "Cancelled Cheque / Bank Proof",
    description: "Optional during draft; required before weekly settlement payouts.",
    icon: "account_balance",
    required: false,
    accept: "image/jpeg,image/png,image/webp,application/pdf",
  },
];

const STATUS_BADGE = {
  draft: "bg-surface-container-highest text-on-surface-variant",
  pending: "bg-amber-100 text-amber-800 border border-amber-200",
  verified: "bg-emerald-100 text-emerald-800 border border-emerald-200",
  rejected: "bg-error/10 text-error border border-error/20",
  suspended: "bg-error/10 text-error border border-error/20",
};

const Verification = () => {
  const navigate = useNavigate();
  const [uploadingType, setUploadingType] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { data, isLoading } = useApiQuery(queryKeys.providerMe, "/provider/me");
  const provider = data?.provider;
  const kycDocs = data?.kycDocs || [];

  const handleFileUpload = async (docType, file) => {
    if (!file) return;
    setError("");
    setSuccess("");
    setUploadingType(docType);
    try {
      const presign = await apiClient.post("/provider/kyc/presign", {
        docType,
        contentType: file.type || "image/jpeg",
      });

      const uploadResponse = await fetch(presign.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type || "image/jpeg" },
        body: file,
      });

      if (!uploadResponse.ok) {
        throw new Error("File upload to secure storage failed. Please retry.");
      }

      await apiClient.post("/provider/kyc/docs", {
        docType,
        storageKey: presign.storageKey,
      });

      await queryClient.invalidateQueries({ queryKey: queryKeys.providerMe });
      setSuccess("Document uploaded securely.");
    } catch (err) {
      setError(err?.message || "Failed to upload KYC document.");
    } finally {
      setUploadingType(null);
    }
  };

  const handleDeleteDoc = async (docId) => {
    setError("");
    try {
      await apiClient.delete(`/provider/kyc/docs/${docId}`);
      await queryClient.invalidateQueries({ queryKey: queryKeys.providerMe });
    } catch (err) {
      setError(err?.message || "Could not remove document.");
    }
  };

  const handleSubmitVerification = async () => {
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      await apiClient.post("/provider/kyc/submit", {});
      await queryClient.invalidateQueries({ queryKey: queryKeys.providerMe });
      setSuccess("Your kitchen has been submitted for FSSAI & hygiene verification!");
      navigate(constants.route.menuManagement);
    } catch (err) {
      setError(err?.message || "Please complete all required documents and FSSAI details before submitting.");
    } finally {
      setSubmitting(false);
    }
  };

  const editorialHeader = (
    <div className="mb-10">
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <span className="text-xs font-black uppercase tracking-widest text-primary">FSSAI & KYC Compliance</span>
        {provider?.verificationStatus && (
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              STATUS_BADGE[provider.verificationStatus] || STATUS_BADGE.draft
            }`}
          >
            Status: {provider.verificationStatus}
          </span>
        )}
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-on-surface mb-4 leading-tight">
        Final Step: <br />
        <span className="text-primary italic">Identity & Food Safety.</span>
      </h1>
      <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
        Upload your FSSAI registration, ID proof, and kitchen hygiene photos to private encrypted storage. Only verified ops reviewers can inspect them via 60-second signed links.
      </p>
    </div>
  );

  return (
    <StepWizard
      steps={STEPS}
      currentStep={2}
      editorialHeader={editorialHeader}
      onNext={handleSubmitVerification}
      onBack={() => navigate(constants.route.businessDetails)}
      nextButtonText={submitting ? "Submitting..." : "Submit for Verification"}
      nextButtonIcon="rocket_launch"
      rightAddon={<span className="text-on-surface-variant text-sm font-medium">Step 3 of 3</span>}
      maxContentWidth="max-w-5xl"
    >
      <div className="space-y-6">
        {provider?.verificationStatus === "rejected" && provider?.rejectionReason && (
          <div className="p-4 rounded-2xl bg-error/10 border border-error/20 text-error text-sm font-semibold">
            Admin Feedback: {provider.rejectionReason}
          </div>
        )}

        {error && (
          <div className="p-4 rounded-2xl bg-error/10 border border-error/20 text-error text-sm font-semibold">
            {error}
          </div>
        )}

        {success && (
          <div className="p-4 rounded-2xl bg-secondary/10 border border-secondary/20 text-secondary text-sm font-semibold">
            {success}
          </div>
        )}

        {isLoading ? (
          <div className="p-8 rounded-3xl bg-surface-container-low text-center text-on-surface-variant">
            Loading kitchen verification profile...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DOC_SLOTS.map((slot) => {
              const matchingDocs = kycDocs.filter(
                (d) => d.docType === slot.docType || (slot.docType === "pan" && d.docType === "aadhaar")
              );
              const isUploading = uploadingType === slot.docType;

              return (
                <section
                  key={slot.docType}
                  className="bg-surface-container-low rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant/15 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 bg-surface-container-highest rounded-2xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-3xl text-primary">{slot.icon}</span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          matchingDocs.length > 0
                            ? "bg-emerald-100 text-emerald-800"
                            : slot.required
                              ? "bg-amber-100 text-amber-800"
                              : "bg-surface-container-highest text-on-surface-variant"
                        }`}
                      >
                        {matchingDocs.length > 0 ? `${matchingDocs.length} Uploaded` : slot.required ? "Required" : "Optional"}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold mb-2">{slot.title}</h2>
                    <p className="text-sm text-on-surface-variant mb-5 leading-relaxed">{slot.description}</p>

                    {matchingDocs.length > 0 && (
                      <ul className="space-y-2 mb-5">
                        {matchingDocs.map((doc) => (
                          <li
                            key={doc.id}
                            className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/80 border border-outline-variant/20 text-xs"
                          >
                            <span className="truncate font-medium text-on-surface">
                              {doc.storageKey.split("/").pop()}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              {doc.signedUrl && (
                                <a
                                  href={doc.signedUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-primary font-bold hover:underline"
                                >
                                  View
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteDoc(doc.id)}
                                className="text-error hover:underline font-bold"
                              >
                                Remove
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <label className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-primary/10 text-primary font-black uppercase tracking-widest text-xs cursor-pointer hover:bg-primary hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-base">upload</span>
                    {isUploading ? "Uploading..." : matchingDocs.length > 0 ? "Upload Another" : "Upload Document"}
                    <input
                      type="file"
                      accept={slot.accept}
                      disabled={isUploading}
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        handleFileUpload(slot.docType, file);
                      }}
                    />
                  </label>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </StepWizard>
  );
};

export default memo(Verification);
