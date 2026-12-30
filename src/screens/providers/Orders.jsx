import { memo, useState } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/sidebar/Sidebar";
import { handleProviderTabChange, PROVIDER_NAV_ITEMS } from "../../helpers/providerNav";
import {
  apiClient,
  queryClient,
  queryKeys,
  useApiMutation,
  useApiQuery,
  useOrderEventStream,
} from "../../helpers/queries";

function todayIstDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const NEXT_STATUS = {
  scheduled: { status: "preparing", label: "Start Preparing" },
  preparing: { status: "ready", label: "Mark Packed / Ready" },
  ready: { status: "out_for_delivery", label: "Out for Delivery" },
};

function formatStatus(status) {
  return String(status || "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function statusBadgeClass(status) {
  switch (status) {
    case "delivered":
      return "bg-emerald-100 text-emerald-800";
    case "out_for_delivery":
      return "bg-primary/15 text-primary";
    case "ready":
      return "bg-secondary/15 text-secondary";
    case "preparing":
      return "bg-amber-100 text-amber-800";
    case "cancelled":
    case "failed":
      return "bg-rose-100 text-rose-700";
    default:
      return "bg-surface-container-high text-on-surface-variant";
  }
}

const Orders = () => {
  const navigate = useNavigate();
  const [date, setDate] = useState(todayIstDate);
  const [slot, setSlot] = useState("lunch");
  const [viewMode, setViewMode] = useState("clusters"); // 'clusters' | 'list'
  const [feedback, setFeedback] = useState(null);

  // Delivery proof modal state
  const [deliverOrder, setDeliverOrder] = useState(null);
  const [otpInput, setOtpInput] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const prepQueryKey = queryKeys.providerPrepSheet(date, slot);
  const { data, isLoading, refetch } = useApiQuery(prepQueryKey, "/provider/prep-sheet", {
    params: { date, slot },
  });

  // Real-time SSE updates for provider prep sheet
  const { connected: sseConnected } = useOrderEventStream("/provider/orders/stream", {
    enabled: true,
    onEvent: () => {
      queryClient.invalidateQueries({ queryKey: prepQueryKey });
    },
  });

  const generateBatchMutation = useApiMutation("/provider/orders/generate-batch", {
    method: "POST",
    onSuccess: (res) => {
      setFeedback({
        type: "success",
        text:
          res?.createdCount > 0
            ? `Generated ${res.createdCount} daily order(s) for ${slot} (${date}).`
            : res?.holidayCreditedCount > 0
              ? `Kitchen holiday detected: auto-extended ${res.holidayCreditedCount} active subscription(s).`
              : "All eligible orders for this slot are already generated.",
      });
      queryClient.invalidateQueries({ queryKey: prepQueryKey });
    },
    onError: (err) => setFeedback({ type: "error", text: err.message || "Batch generation failed" }),
  });

  const updateStatusMutation = useApiMutation((vars) => `/provider/orders/${vars.orderId}/status`, {
    method: "PATCH",
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: prepQueryKey });
    },
    onError: (err) => setFeedback({ type: "error", text: err.message || "Failed to update status" }),
  });

  const bulkStatusMutation = useApiMutation("/provider/orders/bulk-status", {
    method: "PATCH",
    onSuccess: (res) => {
      setFeedback({
        type: "success",
        text: `Updated ${res?.updatedCount ?? 0} order(s) to ${formatStatus(res?.toStatus)}.`,
      });
      queryClient.invalidateQueries({ queryKey: prepQueryKey });
    },
    onError: (err) => setFeedback({ type: "error", text: err.message || "Bulk update failed" }),
  });

  const deliverMutation = useApiMutation((vars) => `/provider/orders/${vars.orderId}/deliver`, {
    method: "POST",
    onSuccess: (res) => {
      setFeedback({
        type: "success",
        text: `Order ${res?.orderCode} delivered (verified via ${res?.verifiedBy === "otp" ? "Customer OTP" : "Doorstep Photo"}).`,
      });
      setDeliverOrder(null);
      setOtpInput("");
      setPhotoUrl("");
      queryClient.invalidateQueries({ queryKey: prepQueryKey });
    },
    onError: (err) => setFeedback({ type: "error", text: err.message || "Delivery confirmation failed" }),
  });

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !deliverOrder) return;
    setUploadingPhoto(true);
    try {
      const presign = await apiClient.post(`/provider/orders/${deliverOrder.id}/proof/presign`, {
        fileName: file.name,
        contentType: file.type || "image/jpeg",
      });
      const uploadRes = await fetch(presign.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type || "image/jpeg" },
        body: file,
      });
      if (!uploadRes.ok) {
        throw new Error("Photo upload failed");
      }
      setPhotoUrl(presign.publicUrl);
    } catch (err) {
      setFeedback({ type: "error", text: err.message || "Could not upload delivery proof photo" });
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleConfirmDelivery = (e) => {
    e.preventDefault();
    if (!deliverOrder) return;
    deliverMutation.mutate({
      orderId: deliverOrder.id,
      body: {
        otp: otpInput.trim() || undefined,
        deliveryProofUrl: photoUrl.trim() || undefined,
      },
    });
  };

  const orders = data?.orders ?? [];
  const prepSummary = data?.prepSummary ?? [];
  const dropClusters = data?.dropClusters ?? [];
  const statusCounts = data?.statusCounts ?? {};

  const renderOrderRow = (order) => {
    const nextAction = NEXT_STATUS[order.status];
    const canDeliver = order.status === "ready" || order.status === "out_for_delivery";

    return (
      <div
        key={order.id}
        className="bg-white/90 rounded-[1.5rem] p-5 border border-outline-variant/15 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black tracking-widest text-primary uppercase">{order.orderCode}</span>
            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${statusBadgeClass(order.status)}`}>
              {formatStatus(order.status)}
            </span>
            {order.isTrial && (
              <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-secondary/15 text-secondary">
                Trial Box
              </span>
            )}
            <span className="text-xs font-bold text-on-surface-variant">Qty {order.quantity}</span>
          </div>
          <h4 className="text-base font-bold font-headline text-on-surface">
            {order.customerName} · <span className="text-on-surface-variant font-medium">{order.planTitle}</span>
          </h4>
          <p className="text-xs text-on-surface-variant">
            Drop:{" "}
            <strong className="text-on-surface">
              {order.deliveryAddress?.buildingPgName || order.deliveryAddress?.addressLine || "Address on file"}
            </strong>{" "}
            ({order.deliveryAddress?.pincode || "—"}) · Phone: {order.maskedPhone}
          </p>
          {order.dietaryNotes && (
            <p className="text-xs font-bold text-amber-800 bg-amber-50 inline-block px-2.5 py-0.5 rounded-lg">
              Notes: {order.dietaryNotes}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {nextAction && (
            <button
              type="button"
              disabled={updateStatusMutation.isPending}
              onClick={() =>
                updateStatusMutation.mutate({
                  orderId: order.id,
                  body: { status: nextAction.status },
                })
              }
              className="px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-black uppercase tracking-wider hover:opacity-90 disabled:opacity-40"
            >
              {nextAction.label}
            </button>
          )}

          {canDeliver && (
            <button
              type="button"
              onClick={() => {
                setOtpInput("");
                setPhotoUrl("");
                setDeliverOrder(order);
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black uppercase tracking-wider hover:opacity-90"
            >
              Confirm Delivery (OTP / Photo)
            </button>
          )}

          {order.status === "delivered" && order.deliveryProofUrl && (
            <a
              href={order.deliveryProofUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-primary underline px-2"
            >
              Proof Photo
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      <Sidebar
        navItems={PROVIDER_NAV_ITEMS}
        activeTab="orders"
        onTabChange={(id) => handleProviderTabChange(navigate, id)}
      />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-8">
          <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-12 lg:pt-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                    data?.isCutoffLocked
                      ? "bg-secondary/15 text-secondary"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {data?.isCutoffLocked ? "Cutoff Locked" : "Cutoff Open"} ·{" "}
                  {data?.cutoffIst?.slice(0, 5) || (slot === "lunch" ? "09:00" : "16:00")} IST
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                    sseConnected ? "bg-emerald-100 text-emerald-700" : "bg-surface-container-high text-on-surface-variant"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${sseConnected ? "bg-emerald-500 animate-pulse" : "bg-outline"}`} />
                  {sseConnected ? "Live SSE" : "Manual Sync"}
                </span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Daily Prep <span className="italic font-serif text-primary">Sheet</span>
              </h1>
              <p className="text-on-surface-variant font-body text-base">
                Aggregated cooking counts and building/PG-clustered self-delivery dispatch.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="px-4 py-2.5 rounded-2xl bg-white border border-outline-variant/30 text-sm font-bold"
              />
              <div className="flex gap-1.5 bg-surface-container-high/60 p-1 rounded-full">
                {["lunch", "dinner"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSlot(item)}
                    className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                      slot === item ? "bg-primary text-white shadow-sm" : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={generateBatchMutation.isPending}
                onClick={() => generateBatchMutation.mutate({ body: { date, slot } })}
                className="px-4 py-2.5 rounded-2xl bg-secondary text-white text-xs font-black uppercase tracking-wider hover:opacity-90 disabled:opacity-50"
              >
                {generateBatchMutation.isPending ? "Generating..." : "Sync Batch"}
              </button>
            </div>
          </header>

          {feedback && (
            <div
              className={`px-5 py-3.5 rounded-2xl flex items-center justify-between text-sm font-bold border ${
                feedback.type === "error"
                  ? "bg-rose-50 text-rose-700 border-rose-200"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
              }`}
            >
              <span>{feedback.text}</span>
              <button type="button" onClick={() => setFeedback(null)} className="text-xs uppercase opacity-70">
                Dismiss
              </button>
            </div>
          )}

          {/* Aggregated Kitchen Prep Summary */}
          <section className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 border border-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-black font-headline">Cooking Prep Totals</h2>
                <p className="text-xs text-on-surface-variant">
                  Total Boxes: <strong className="text-on-surface">{data?.totalBoxes ?? 0}</strong> ({data?.regularBoxes ?? 0}{" "}
                  Regular · {data?.trialBoxes ?? 0} Trial)
                </p>
              </div>

              {/* 1-Tap Bulk Status Actions */}
              <div className="flex flex-wrap gap-2">
                {(statusCounts.scheduled ?? 0) > 0 && (
                  <button
                    type="button"
                    disabled={bulkStatusMutation.isPending}
                    onClick={() =>
                      bulkStatusMutation.mutate({
                        body: { date, slot, fromStatus: "scheduled", toStatus: "preparing" },
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-black uppercase tracking-wider"
                  >
                    Start Preparing All ({statusCounts.scheduled})
                  </button>
                )}
                {(statusCounts.preparing ?? 0) > 0 && (
                  <button
                    type="button"
                    disabled={bulkStatusMutation.isPending}
                    onClick={() =>
                      bulkStatusMutation.mutate({
                        body: { date, slot, fromStatus: "preparing", toStatus: "ready" },
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-secondary text-white text-xs font-black uppercase tracking-wider"
                  >
                    Mark All Packed ({statusCounts.preparing})
                  </button>
                )}
                {(statusCounts.ready ?? 0) > 0 && (
                  <button
                    type="button"
                    disabled={bulkStatusMutation.isPending}
                    onClick={() =>
                      bulkStatusMutation.mutate({
                        body: { date, slot, fromStatus: "ready", toStatus: "out_for_delivery" },
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-black uppercase tracking-wider"
                  >
                    Dispatch All ({statusCounts.ready})
                  </button>
                )}
              </div>
            </div>

            {prepSummary.length === 0 ? (
              <p className="text-sm text-on-surface-variant">
                No active boxes queued for {slot} on {date}. Click &quot;Sync Batch&quot; to pull eligible active subscriptions.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {prepSummary.map((row) => (
                  <div
                    key={`${row.planTitle}-${row.isTrial}`}
                    className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/15"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-sm text-on-surface">
                        {row.planTitle} {row.isTrial ? "(Trial)" : ""}
                      </h3>
                      <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-black">
                        {row.totalBoxes} box{row.totalBoxes > 1 ? "es" : ""}
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {row.notesBreakdown.map((n) => (
                        <li key={n.note} className="text-xs text-on-surface-variant flex justify-between">
                          <span>{n.note}</span>
                          <strong className="text-on-surface">×{n.count}</strong>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* View Mode Switcher */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setViewMode("clusters")}
                className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider ${
                  viewMode === "clusters"
                    ? "bg-primary text-white"
                    : "bg-white border border-outline-variant/20 text-on-surface-variant"
                }`}
              >
                Clustered Drops ({dropClusters.length})
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider ${
                  viewMode === "list"
                    ? "bg-primary text-white"
                    : "bg-white border border-outline-variant/20 text-on-surface-variant"
                }`}
              >
                All Orders ({orders.length})
              </button>
            </div>
            <button type="button" onClick={() => refetch()} className="text-xs font-bold text-primary hover:underline">
              Refresh
            </button>
          </div>

          {/* Orders / Clusters Area */}
          {isLoading ? (
            <p className="text-sm text-on-surface-variant">Loading prep sheet...</p>
          ) : orders.length === 0 ? (
            <div className="bg-white/70 backdrop-blur-xl rounded-[2rem] p-12 text-center border border-outline-variant/20">
              <span className="material-symbols-outlined text-5xl text-outline mb-3">receipt_long</span>
              <h2 className="text-xl font-bold font-headline">No {slot} orders scheduled for {date}</h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Orders lock automatically after the {data?.cutoffIst?.slice(0, 5) || (slot === "lunch" ? "09:00" : "16:00")} IST cutoff, or tap Sync Batch above.
              </p>
            </div>
          ) : viewMode === "clusters" ? (
            <div className="space-y-6">
              {dropClusters.map((cluster) => (
                <div
                  key={cluster.clusterKey}
                  className="bg-white/70 backdrop-blur-xl rounded-[2rem] p-6 border border-white shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-outline-variant/15">
                    <div>
                      <h3 className="text-lg font-black font-headline text-on-surface">
                        {cluster.buildingOrArea}{" "}
                        <span className="text-xs font-bold text-on-surface-variant">({cluster.pincode})</span>
                      </h3>
                      <p className="text-xs text-on-surface-variant">
                        {cluster.totalBoxes} box{cluster.totalBoxes > 1 ? "es" : ""} · {cluster.deliveredCount} of{" "}
                        {cluster.orders.length} delivered
                      </p>
                    </div>
                    {cluster.mapsUrl && (
                      <a
                        href={cluster.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-black uppercase tracking-wider hover:bg-primary/20"
                      >
                        <span className="material-symbols-outlined text-[16px]">map</span>
                        Open Maps Route
                      </a>
                    )}
                  </div>
                  <div className="space-y-3">{cluster.orders.map(renderOrderRow)}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">{orders.map(renderOrderRow)}</div>
          )}
        </div>
      </main>

      {/* Delivery Proof Modal (OTP or Doorstep Photo) */}
      {deliverOrder && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmDelivery}
            className="bg-white rounded-[2rem] p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5"
          >
            <h3 className="text-xl font-black font-headline">Confirm Delivery</h3>
            <p className="text-xs text-on-surface-variant">
              Order <strong>{deliverOrder.orderCode}</strong> for <strong>{deliverOrder.customerName}</strong>. Enter the
              customer&apos;s 4-digit OTP or upload a doorstep delivery photo.
            </p>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                4-Digit Customer OTP
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="e.g. 4821"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, "").slice(0, 4))}
                className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 text-lg font-mono font-black tracking-[0.3em] text-center"
              />
            </div>

            <div className="text-center text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
              — OR / AND —
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                Doorstep Photo Proof
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                disabled={uploadingPhoto}
                className="w-full text-xs"
              />
              {uploadingPhoto && <p className="text-xs text-primary mt-1">Uploading photo proof...</p>}
              {photoUrl && (
                <p className="text-xs text-emerald-700 font-bold mt-1">Photo uploaded and ready to attach.</p>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeliverOrder(null)}
                className="px-5 py-2.5 rounded-xl border border-outline-variant/30 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={deliverMutation.isPending || uploadingPhoto || (!otpInput && !photoUrl)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-black uppercase tracking-wider disabled:opacity-40"
              >
                {deliverMutation.isPending ? "Verifying..." : "Mark Delivered"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default memo(Orders);
