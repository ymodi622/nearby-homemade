import { memo, useState } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/sidebar/Sidebar";
import { PROVIDER_NAV_ITEMS, handleProviderTabChange } from "../../helpers/providerNav";

const INITIAL_ORDERS = [
  {
    id: "ORD-2026-101",
    customer: "Rahul Kapoor",
    building: "Sunrise PG, Sector 14",
    plan: "Homestyle Veg Thali",
    notes: "Less oil, 4 phulkas",
    slot: "Lunch",
    status: "Preparing",
    otp: "4821",
  },
  {
    id: "ORD-2026-102",
    customer: "Sanya Malhotra",
    building: "Sunrise PG, Sector 14",
    plan: "3-Day Paid Trial Box",
    notes: "Jain (No onion/garlic)",
    slot: "Lunch",
    status: "Ready",
    otp: "9104",
  },
  {
    id: "ORD-2026-103",
    customer: "Arun Varma",
    building: "Cyber Hub Tower B",
    plan: "High-Protein Dal & Paneer Thali",
    notes: "Less spice",
    slot: "Lunch",
    status: "Out for Delivery",
    otp: "3372",
  },
];

const STATUS_FLOW = ["Preparing", "Ready", "Out for Delivery", "Delivered"];

const Orders = () => {
  const navigate = useNavigate();
  const [slot, setSlot] = useState("Lunch");
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  const advanceStatus = (orderId) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const nextIndex = Math.min(STATUS_FLOW.indexOf(order.status) + 1, STATUS_FLOW.length - 1);
        return { ...order, status: STATUS_FLOW[nextIndex] };
      })
    );
  };

  const filteredOrders = orders.filter((o) => o.slot === slot);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex">
      <Sidebar navItems={PROVIDER_NAV_ITEMS} activeTab="orders" onTabChange={(id) => handleProviderTabChange(navigate, id)} />

      <main className="flex-1 w-full relative z-10 lg:pl-64 xl:pl-[280px]">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pt-12 lg:pt-0">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                Cutoff Locked: 09:00 AM IST
              </span>
              <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface font-headline mt-3 mb-2">
                Daily Prep <span className="italic font-serif text-primary">Sheet</span>
              </h1>
              <p className="text-on-surface-variant font-body text-base">
                Batch-grouped orders ready for packing and clustered self-delivery.
              </p>
            </div>

            <div className="flex gap-2">
              {["Lunch", "Dinner"].map((item) => (
                <button
                  key={item}
                  onClick={() => setSlot(item)}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all ${
                    slot === item
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "bg-surface-container-high/60 text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </header>

          {filteredOrders.length === 0 ? (
            <div className="bg-white/70 backdrop-blur-xl rounded-[2rem] p-12 text-center border border-outline-variant/20">
              <span className="material-symbols-outlined text-5xl text-outline mb-3">receipt_long</span>
              <h2 className="text-xl font-bold font-headline">No {slot.toLowerCase()} orders scheduled yet</h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Orders will lock automatically after the {slot === "Lunch" ? "9:00 AM" : "4:00 PM"} IST cutoff.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 border border-white shadow-warm-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-black tracking-widest text-primary uppercase">{order.id}</span>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-surface-container-high text-on-surface">
                        {order.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold font-headline text-on-surface">
                      {order.customer} · <span className="text-on-surface-variant font-medium">{order.plan}</span>
                    </h3>
                    <p className="text-xs text-on-surface-variant">
                      Drop: <strong className="text-on-surface">{order.building}</strong> · Notes: {order.notes}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-on-surface-variant bg-surface-container-lowest px-3 py-2 rounded-xl border border-outline-variant/20">
                      OTP: {order.otp}
                    </span>
                    <button
                      disabled={order.status === "Delivered"}
                      onClick={() => advanceStatus(order.id)}
                      className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-black uppercase tracking-wider disabled:opacity-40 hover:opacity-90 transition-opacity"
                    >
                      {order.status === "Delivered" ? "Delivered" : "Advance Status"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default memo(Orders);
