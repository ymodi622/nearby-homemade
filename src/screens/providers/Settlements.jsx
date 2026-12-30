import { memo } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/sidebar/Sidebar";
import envs from "../../helpers/envs";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";
import { queryKeys, useApiQuery } from "../../helpers/queries";

function formatInr(paise = 0) {
  return `₹${(Number(paise || 0) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

const STATUS_BADGE = {
  pending: "bg-amber-100 text-amber-800",
  processing: "bg-blue-100 text-blue-800",
  settled: "bg-emerald-100 text-emerald-800",
  failed: "bg-error/10 text-error",
};

const Settlements = () => {
  const navigate = useNavigate();
  const { data, isLoading, error } = useApiQuery(queryKeys.providerSettlements, "/provider/settlements");

  const summary = data?.summary || {};
  const payouts = data?.payouts || [];
  const provider = data?.provider || {};
  const csvUrl = `${envs.API_URL.replace(/\/+$/, "")}/provider/settlements/export.csv`;

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      <Sidebar navItems={PROVIDER_NAV_ITEMS} activeTab="settlements" onTabChange={(id) => handleProviderTabChange(navigate, id)} />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-8">
          <header className="pt-12 lg:pt-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-2">
                Weekly <span className="italic font-serif text-primary">Settlements</span>
              </h1>
              <p className="text-on-surface-variant font-body text-base">
                Transparent breakdown of Gross Meal Value, {data?.commissionRatePercent ?? 14}% commission, 18% GST on commission, and bank UTR payouts.
              </p>
            </div>
            <a
              href={csvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:opacity-95 transition-opacity self-start"
            >
              <span className="material-symbols-outlined text-lg">download</span>
              Export Ledger CSV
            </a>
          </header>

          {error && (
            <div className="rounded-2xl bg-error/10 border border-error/20 p-4 text-sm text-error font-semibold">
              {error?.message || "Failed to load settlements ledger."}
            </div>
          )}

          {/* KPI Summary Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white/80 backdrop-blur-xl rounded-[1.75rem] p-5 border border-white shadow-warm-sm">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Gross Meal Value</p>
              <p className="text-2xl font-black font-headline text-on-surface mt-2">{formatInr(summary.grossMealPaise)}</p>
              <p className="text-xs text-on-surface-variant mt-1">{summary.totalOrders ?? 0} delivered meals</p>
            </div>
            <div className="bg-white/80 backdrop-blur-xl rounded-[1.75rem] p-5 border border-white shadow-warm-sm">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Commission + 18% GST</p>
              <p className="text-2xl font-black font-headline text-amber-700 mt-2">
                {formatInr((summary.commissionPaise || 0) + (summary.commissionGstPaise || 0))}
              </p>
              <p className="text-xs text-on-surface-variant mt-1">
                Comm {formatInr(summary.commissionPaise)} + GST {formatInr(summary.commissionGstPaise)}
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-xl rounded-[1.75rem] p-5 border border-white shadow-warm-sm">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Total Settled (Bank)</p>
              <p className="text-2xl font-black font-headline text-emerald-700 mt-2">{formatInr(summary.settledPaise)}</p>
              <p className="text-xs text-on-surface-variant mt-1">
                {provider.bankAccountLast4 ? `A/c ••••${provider.bankAccountLast4} (${provider.bankIfsc || "IFSC"})` : "Bank verified"}
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-xl rounded-[1.75rem] p-5 border border-white shadow-warm-sm">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Pending Payout</p>
              <p className="text-2xl font-black font-headline text-primary mt-2">{formatInr(summary.pendingPaise)}</p>
              <p className="text-xs text-on-surface-variant mt-1">5% Food GST remitted by TiffinAI</p>
            </div>
          </section>

          {/* Weekly Payouts Table */}
          <section className="bg-white/80 backdrop-blur-xl rounded-[2rem] border border-white shadow-warm-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
              <h2 className="text-lg font-extrabold font-headline">Weekly Settlement Batches</h2>
              <span className="text-xs font-bold text-on-surface-variant">CGST Sec 9(5) Compliant</span>
            </div>

            {isLoading ? (
              <div className="p-10 text-center text-on-surface-variant">Loading settlement ledger...</div>
            ) : payouts.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <span className="material-symbols-outlined text-4xl text-outline">receipt_long</span>
                <p className="font-bold text-on-surface">No settlement batches generated yet</p>
                <p className="text-xs text-on-surface-variant">
                  Weekly payouts are generated every Monday for all delivered tiffins from the prior week.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-container-low text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                    <tr>
                      <th className="px-6 py-4">Period</th>
                      <th className="px-4 py-4">Meals</th>
                      <th className="px-4 py-4">Gross</th>
                      <th className="px-4 py-4">Commission</th>
                      <th className="px-4 py-4">18% GST</th>
                      <th className="px-4 py-4">Adjustments</th>
                      <th className="px-4 py-4">Net Payable</th>
                      <th className="px-4 py-4">Status / UTR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {payouts.map((p) => (
                      <tr key={p.id} className="hover:bg-surface-container-low/40 transition-colors">
                        <td className="px-6 py-4 font-bold whitespace-nowrap">
                          {p.periodStart} → {p.periodEnd}
                        </td>
                        <td className="px-4 py-4">{p.orderCount}</td>
                        <td className="px-4 py-4 font-semibold">{formatInr(p.grossMealPaise)}</td>
                        <td className="px-4 py-4 text-on-surface-variant">-{formatInr(p.commissionPaise)}</td>
                        <td className="px-4 py-4 text-on-surface-variant">-{formatInr(p.commissionGstPaise)}</td>
                        <td className="px-4 py-4 text-on-surface-variant">
                          {p.refundsAdjustmentPaise > 0 ? `-${formatInr(p.refundsAdjustmentPaise)}` : "₹0.00"}
                        </td>
                        <td className="px-4 py-4 font-black text-primary">{formatInr(p.netPayablePaise)}</td>
                        <td className="px-4 py-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase ${STATUS_BADGE[p.status] || ""}`}>
                            {p.status}
                          </span>
                          {p.utrNumber && <p className="text-[11px] font-mono text-on-surface-variant mt-1">UTR: {p.utrNumber}</p>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default memo(Settlements);
