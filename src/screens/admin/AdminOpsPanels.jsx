import { memo, useState } from "react";

import envs from "../../helpers/envs";
import { apiClient, queryClient, queryKeys, useApiQuery } from "../../helpers/queries";

function formatInr(paise = 0) {
  return `₹${(Number(paise || 0) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export const AdminSupportPanel = memo(() => {
  const [statusFilter, setStatusFilter] = useState("open");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [creditRupees, setCreditRupees] = useState("130");
  const [resolutionNote, setResolutionNote] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const { data, isLoading } = useApiQuery(queryKeys.adminSupportTickets(statusFilter), "/admin/support/tickets", {
    params: statusFilter ? { status: statusFilter } : undefined,
  });

  const tickets = data?.tickets || [];

  const handleResolve = async (resolution) => {
    if (!selectedTicket) return;
    setMessage("");
    setBusy(true);
    try {
      const creditAmountPaise = resolution === "dismissed" ? 0 : Math.round(Number(creditRupees || 0) * 100);
      await apiClient.post(`/admin/support/tickets/${selectedTicket.id}/resolve`, {
        resolution,
        creditAmountPaise,
        resolutionNote: resolutionNote.trim() || `Resolved as ${resolution}`,
      });
      setMessage(`Ticket ${selectedTicket.ticketCode} resolved (${resolution}).`);
      setSelectedTicket(null);
      setResolutionNote("");
      await queryClient.invalidateQueries({ queryKey: ["admin", "support", "tickets"] });
    } catch (err) {
      setMessage(err?.message || "Failed to resolve ticket.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "open", label: "Open" },
          { id: "resolved_credit", label: "Credited" },
          { id: "resolved_refund", label: "Refunded" },
          { id: "dismissed", label: "Dismissed" },
          { id: "", label: "All Tickets" },
        ].map((t) => (
          <button
            type="button"
            key={t.id || "all"}
            onClick={() => {
              setStatusFilter(t.id);
              setSelectedTicket(null);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              statusFilter === t.id ? "bg-primary text-white" : "bg-white text-on-surface-variant border border-outline-variant/20"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {message && <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold">{message}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-3">
          {isLoading ? (
            <div className="p-8 rounded-3xl bg-white text-center text-sm text-on-surface-variant">Loading tickets...</div>
          ) : tickets.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white text-center text-sm text-on-surface-variant">No support tickets found.</div>
          ) : (
            tickets.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setSelectedTicket(t)}
                className={`w-full text-left p-5 rounded-3xl bg-white border-2 transition-all space-y-1.5 ${
                  selectedTicket?.id === t.id ? "border-primary shadow-md" : "border-transparent hover:border-outline-variant/30"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-black text-primary">{t.ticketCode}</span>
                  <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    {t.issueType.replace(/_/g, " ")}
                  </span>
                </div>
                <p className="font-bold text-sm text-on-surface">{t.customerName} {t.kitchenName ? `· ${t.kitchenName}` : ""}</p>
                <p className="text-xs text-on-surface-variant line-clamp-2">{t.description}</p>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-outline-variant/15">
          {!selectedTicket ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-4xl mb-2">support_agent</span>
              <p className="font-bold">Select a support ticket to review and issue instant wallet credit</p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-outline-variant/15 pb-4">
                <div>
                  <p className="text-xs font-mono font-black text-primary">{selectedTicket.ticketCode}</p>
                  <h3 className="text-xl font-black font-headline">{selectedTicket.customerName}</h3>
                  <p className="text-xs text-on-surface-variant">{selectedTicket.customerPhone} · {selectedTicket.kitchenName || "General"}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-surface-container-high">
                  {selectedTicket.status}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-surface-container-low text-sm leading-relaxed">{selectedTicket.description}</div>

              {(selectedTicket.status === "open" || selectedTicket.status === "in_review") && (
                <div className="space-y-4 pt-2">
                  <div>
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                      Wallet Credit / Refund Amount (INR)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={creditRupees}
                      onChange={(e) => setCreditRupees(e.target.value)}
                      className="w-full rounded-2xl border border-outline-variant/30 px-4 py-2.5 text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant block mb-1">
                      Resolution Note (sent to customer)
                    </label>
                    <textarea
                      rows={2}
                      value={resolutionNote}
                      onChange={(e) => setResolutionNote(e.target.value)}
                      placeholder="e.g., Issued ₹130 instant wallet credit for delayed delivery."
                      className="w-full rounded-2xl border border-outline-variant/30 p-3 text-sm"
                    />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleResolve("resolved_credit")}
                      className="px-5 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-emerald-700 disabled:opacity-50"
                    >
                      Issue Wallet Credit
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleResolve("resolved_refund")}
                      className="px-5 py-3 rounded-2xl bg-primary text-white font-bold text-xs uppercase tracking-wider hover:opacity-90 disabled:opacity-50"
                    >
                      Mark Gateway Refund
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleResolve("dismissed")}
                      className="px-5 py-3 rounded-2xl bg-surface-container-highest text-on-surface font-bold text-xs uppercase tracking-wider disabled:opacity-50"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export const AdminSettlementsPanel = memo(() => {
  const today = new Date().toISOString().slice(0, 10);
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);

  const [periodStart, setPeriodStart] = useState(weekAgo);
  const [periodEnd, setPeriodEnd] = useState(today);
  const [utrInputs, setUtrInputs] = useState({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const { data, isLoading } = useApiQuery(queryKeys.adminSettlements(), "/admin/settlements");
  const payouts = data?.payouts || [];
  const summary = data?.summary || {};
  const csvUrl = `${envs.API_URL.replace(/\/+$/, "")}/admin/settlements/export.csv`;

  const handleGenerate = async (e) => {
    e.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const res = await apiClient.post("/admin/settlements/generate", { periodStart, periodEnd });
      setMessage(`Generated/updated ${res?.generatedCount ?? 0} weekly settlement batch(es).`);
      await queryClient.invalidateQueries({ queryKey: ["admin", "settlements"] });
    } catch (err) {
      setMessage(err?.message || "Could not generate settlements.");
    } finally {
      setBusy(false);
    }
  };

  const handleMarkPaid = async (payoutId) => {
    const utrNumber = (utrInputs[payoutId] || "").trim();
    if (utrNumber.length < 6) {
      setMessage("Enter a valid bank UTR number (min 6 characters).");
      return;
    }
    setMessage("");
    setBusy(true);
    try {
      await apiClient.patch(`/admin/settlements/${payoutId}/mark-paid`, { utrNumber });
      setMessage(`Settlement marked paid with UTR ${utrNumber}.`);
      await queryClient.invalidateQueries({ queryKey: ["admin", "settlements"] });
    } catch (err) {
      setMessage(err?.message || "Failed to mark settlement paid.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-outline-variant/15">
          <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Gross GMV</p>
          <p className="text-2xl font-black font-headline mt-1">{formatInr(summary.grossMealPaise)}</p>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-outline-variant/15">
          <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">5% Food GST (Sec 9(5))</p>
          <p className="text-2xl font-black font-headline text-primary mt-1">{formatInr(summary.foodGstPaise)}</p>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-outline-variant/15">
          <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Commission + 18% GST</p>
          <p className="text-2xl font-black font-headline text-amber-700 mt-1">
            {formatInr((summary.commissionPaise || 0) + (summary.commissionGstPaise || 0))}
          </p>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-outline-variant/15">
          <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Pending Provider Payouts</p>
          <p className="text-2xl font-black font-headline text-emerald-700 mt-1">{formatInr(summary.pendingPaise)}</p>
        </div>
      </div>

      <form
        onSubmit={handleGenerate}
        className="bg-white rounded-3xl p-6 border border-outline-variant/15 flex flex-wrap items-end justify-between gap-4"
      >
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">Period Start</label>
            <input type="date" value={periodStart} onChange={(e) => setPeriodStart(e.target.value)} className="rounded-xl border border-outline-variant/30 px-3 py-2 text-sm font-bold" />
          </div>
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant block mb-1">Period End</label>
            <input type="date" value={periodEnd} onChange={(e) => setPeriodEnd(e.target.value)} className="rounded-xl border border-outline-variant/30 px-3 py-2 text-sm font-bold" />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="px-5 py-2.5 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-wider disabled:opacity-50"
          >
            Generate Weekly Batch
          </button>
        </div>
        <a
          href={csvUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-secondary text-white font-bold text-xs uppercase tracking-wider"
        >
          <span className="material-symbols-outlined text-base">download</span>
          Export Tally / CA CSV
        </a>
      </form>

      {message && <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold">{message}</div>}

      <div className="bg-white rounded-3xl border border-outline-variant/15 overflow-x-auto">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-on-surface-variant">Loading settlement batches...</div>
        ) : payouts.length === 0 ? (
          <div className="p-8 text-center text-sm text-on-surface-variant">No settlement batches yet. Select a date range above to generate.</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-container-low text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
              <tr>
                <th className="px-5 py-3">Kitchen</th>
                <th className="px-4 py-3">Period</th>
                <th className="px-4 py-3">Gross</th>
                <th className="px-4 py-3">Comm + 18% GST</th>
                <th className="px-4 py-3">Net Payable</th>
                <th className="px-4 py-3">Settlement Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {payouts.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-4">
                    <p className="font-bold">{p.kitchenName}</p>
                    <p className="text-[11px] text-on-surface-variant">FSSAI: {p.fssaiNumber || "—"}</p>
                  </td>
                  <td className="px-4 py-4 text-xs font-semibold whitespace-nowrap">{p.periodStart} → {p.periodEnd}</td>
                  <td className="px-4 py-4 font-semibold">{formatInr(p.grossMealPaise)}</td>
                  <td className="px-4 py-4 text-xs text-on-surface-variant">{formatInr(p.commissionPaise + p.commissionGstPaise)}</td>
                  <td className="px-4 py-4 font-black text-primary">{formatInr(p.netPayablePaise)}</td>
                  <td className="px-4 py-4">
                    {p.status === "settled" ? (
                      <span className="text-xs font-bold text-emerald-700">Settled · UTR {p.utrNumber}</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="UTR Ref"
                          value={utrInputs[p.id] || ""}
                          onChange={(e) => setUtrInputs((prev) => ({ ...prev, [p.id]: e.target.value }))}
                          className="w-36 rounded-xl border border-outline-variant/30 px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleMarkPaid(p.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 disabled:opacity-50"
                        >
                          Mark Paid
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
});

export const AdminReviewsPanel = memo(() => {
  const { data, isLoading } = useApiQuery(queryKeys.adminReviews, "/admin/reviews");
  const reviews = data?.reviews || [];

  const toggleHidden = async (review) => {
    await apiClient.patch(`/admin/reviews/${review.id}/moderate`, { isHidden: !review.isHidden });
    await queryClient.invalidateQueries({ queryKey: queryKeys.adminReviews });
  };

  return (
    <div className="space-y-4">
      {isLoading ? (
        <div className="p-8 rounded-3xl bg-white text-center text-sm text-on-surface-variant">Loading reviews...</div>
      ) : reviews.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white text-center text-sm text-on-surface-variant">No reviews submitted yet.</div>
      ) : (
        reviews.map((rev) => (
          <div key={rev.id} className="bg-white rounded-3xl p-5 border border-outline-variant/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">{rev.kitchenName}</span>
                <span className="text-xs text-on-surface-variant">by {rev.customerName}</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-black">{rev.overallRating} ★</span>
                {rev.isHidden && <span className="px-2 py-0.5 rounded-full bg-error/10 text-error text-[10px] font-black uppercase">Hidden</span>}
              </div>
              {rev.comment && <p className="text-sm text-on-surface-variant">{rev.comment}</p>}
            </div>
            <button
              type="button"
              onClick={() => toggleHidden(rev)}
              className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 ${
                rev.isHidden ? "bg-emerald-100 text-emerald-800" : "bg-error/10 text-error"
              }`}
            >
              {rev.isHidden ? "Restore Review" : "Hide Flagged Review"}
            </button>
          </div>
        ))
      )}
    </div>
  );
});
