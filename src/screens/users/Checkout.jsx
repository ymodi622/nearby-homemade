import { memo, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import { useAuth } from "../../Context";
import constants from "../../helpers/constants";
import MEDIA from "../../helpers/media";
import { apiClient, queryClient, queryKeys, useApiQuery } from "../../helpers/queries";

function todayIst() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function formatInrPaise(paise) {
  return `₹${((paise || 0) / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const planId = location.state?.planId || location.state?.plan?.id || searchParams.get("planId") || "";
  const initialTrial = Boolean(location.state?.isTrial || searchParams.get("trial") === "1");

  const [isTrial, setIsTrial] = useState(initialTrial);
  const [mealSlot, setMealSlot] = useState("");
  const [durationDays, setDurationDays] = useState(30);
  const [quantity, setQuantity] = useState(1);
  const [startDate, setStartDate] = useState(todayIst());
  const [selectedAddressId, setSelectedAddressId] = useState("");

  // Inline new address form
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: "Home",
    addressLine: "",
    buildingPgName: "",
    pincode: "380009",
    latitude: 23.0365,
    longitude: 72.5611,
  });
  const [savingAddr, setSavingAddr] = useState(false);

  // Server quote & payment states
  const [quoteData, setQuoteData] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const [pendingMockOrder, setPendingMockOrder] = useState(null);
  const [confirmedSub, setConfirmedSub] = useState(null);

  const idempotencyKey = useMemo(
    () => `chk_${planId}_${isTrial ? "t" : durationDays}_${mealSlot || "def"}_${quantity}_${startDate}_${selectedAddressId}`,
    [planId, isTrial, durationDays, mealSlot, quantity, startDate, selectedAddressId]
  );

  const { data: addrData, refetch: refetchAddresses } = useApiQuery(queryKeys.userAddresses, "/users/me/addresses");
  const addresses = addrData?.addresses ?? [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!selectedAddressId && addresses.length > 0) {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      setSelectedAddressId(def.id);
    }
  }, [addresses, selectedAddressId]);

  // Fetch server-authoritative quote whenever checkout parameters change
  useEffect(() => {
    if (!planId) return;
    let cancelled = false;
    setQuoteLoading(true);
    setQuoteError("");

    apiClient
      .post("/checkout/quote", {
        planId,
        isTrial,
        ...(mealSlot ? { mealSlot } : {}),
        ...(isTrial ? {} : { durationDays }),
        quantity,
        startDate,
      })
      .then((res) => {
        if (cancelled) return;
        setQuoteData(res);
        if (!mealSlot && res.quote?.mealSlot) {
          setMealSlot(res.quote.mealSlot);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setQuoteError(err?.message || "Could not compute server quote.");
      })
      .finally(() => {
        if (!cancelled) setQuoteLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [planId, isTrial, mealSlot, durationDays, quantity, startDate]);

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setSavingAddr(true);
    setPayError("");
    try {
      const res = await apiClient.post("/users/me/addresses", {
        ...newAddr,
        isDefault: true,
      });
      await refetchAddresses();
      setSelectedAddressId(res.address.id);
      setShowNewAddress(false);
      setNewAddr((prev) => ({ ...prev, addressLine: "", buildingPgName: "" }));
    } catch (err) {
      setPayError(err?.message || "Failed to save delivery address.");
    } finally {
      setSavingAddr(false);
    }
  };

  const handleCompleteVerification = async ({ subscriptionId, razorpayOrderId, razorpayPaymentId, razorpaySignature }) => {
    const verified = await apiClient.post("/checkout/verify", {
      subscriptionId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });
    setPendingMockOrder(null);
    setConfirmedSub({
      subscriptionId: verified.subscriptionId,
      paymentId: razorpayPaymentId,
      quote: quoteData?.quote,
      plan: quoteData?.plan,
      kitchen: quoteData?.kitchen,
    });
    queryClient.invalidateQueries({ queryKey: queryKeys.subscriptions });
  };

  const handleInitiatePayment = async () => {
    if (!planId || !selectedAddressId) {
      setPayError("Please select or add a delivery address before proceeding.");
      return;
    }

    setPaying(true);
    setPayError("");
    try {
      const order = await apiClient.post(
        "/checkout/initiate",
        {
          planId,
          addressId: selectedAddressId,
          isTrial,
          ...(mealSlot ? { mealSlot } : {}),
          ...(isTrial ? {} : { durationDays }),
          quantity,
          startDate,
        },
        { idempotencyKey }
      );

      if (order.mockMode && order.devPaymentHint) {
        setPendingMockOrder(order);
        setPaying(false);
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded) {
        throw new Error("Could not load Razorpay Checkout SDK. Check your internet connection.");
      }

      const rzp = new window.Razorpay({
        key: order.razorpayKeyId,
        amount: order.amountPaise,
        currency: order.currency,
        name: "Nearby-Homemade (TiffinAI)",
        description: `${quoteData?.plan?.title || "Meal Plan"} (${isTrial ? "Trial" : `${durationDays} days`})`,
        order_id: order.razorpayOrderId,
        prefill: {
          name: user?.fullName || "",
          contact: user?.phone || "",
          email: user?.email || "",
        },
        handler: async (response) => {
          try {
            await handleCompleteVerification({
              subscriptionId: order.subscriptionId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
          } catch (err) {
            setPayError(err?.message || "Payment verification failed. Contact support if charged.");
          } finally {
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => setPaying(false),
        },
      });
      rzp.open();
    } catch (err) {
      setPayError(err?.message || "Could not initiate checkout.");
      setPaying(false);
    }
  };

  if (!planId) {
    return (
      <div className="bg-surface text-on-surface min-h-screen flex flex-col">
        <Header />
        <main className="max-w-xl mx-auto px-6 py-24 text-center flex-grow">
          <span className="material-symbols-outlined text-5xl text-primary mb-4">shopping_bag</span>
          <h1 className="text-3xl font-black mb-2">No meal plan selected</h1>
          <p className="text-on-surface-variant mb-6">Choose a kitchen and meal plan first to see your server-verified quote.</p>
          <button
            type="button"
            onClick={() => navigate(constants.route.discovery)}
            className="px-6 py-3 rounded-2xl bg-primary text-white font-black text-sm"
          >
            Browse Nearby Kitchens
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  // Confirmed Subscription & GST Invoice Download Screen
  if (confirmedSub) {
    const invoiceUrl = `${constants.url.checkoutInvoice(confirmedSub.subscriptionId)}?stream=true`;
    return (
      <div className="bg-surface text-on-surface min-h-screen flex flex-col">
        <Header />
        <main className="max-w-2xl w-full mx-auto px-6 py-16 flex-grow">
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-[2.5rem] p-8 md:p-12 text-center shadow-xl space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-secondary/15 text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-5xl">check_circle</span>
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-secondary">Subscription Active</span>
              <h1 className="text-3xl md:text-4xl font-black mt-1">Your Tiffin is Confirmed!</h1>
              <p className="text-on-surface-variant mt-2 text-sm">
                {confirmedSub.plan?.title} by {confirmedSub.kitchen?.kitchenName}
              </p>
            </div>

            <div className="bg-surface-container-low rounded-2xl p-6 text-left space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Subscription ID</span>
                <span className="font-mono font-bold">{confirmedSub.subscriptionId.slice(0, 8).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Payment Reference</span>
                <span className="font-mono font-bold">{confirmedSub.paymentId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Schedule</span>
                <span className="font-bold">
                  {confirmedSub.quote?.startDate} → {confirmedSub.quote?.endDate} ({confirmedSub.quote?.totalMeals} meals)
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-outline-variant/20">
                <span className="font-black">Total Paid (incl. 5% GST)</span>
                <span className="font-black text-primary">{formatInrPaise(confirmedSub.quote?.totalPayablePaise)}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={invoiceUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-4 px-6 rounded-2xl border-2 border-primary text-primary font-black text-sm flex items-center justify-center gap-2 hover:bg-primary/5"
              >
                <span className="material-symbols-outlined text-lg">receipt_long</span>
                Download GST Invoice (PDF)
              </a>
              <button
                type="button"
                onClick={() => navigate(constants.route.dashboard)}
                className="flex-1 py-4 px-6 rounded-2xl bg-primary text-white font-black text-sm flex items-center justify-center gap-2"
              >
                Go to My Meals
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const quote = quoteData?.quote;
  const plan = quoteData?.plan;
  const kitchen = quoteData?.kitchen;
  const allowedDurations = plan?.allowedDurations?.length ? plan.allowedDurations : [7, 15, 30];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Header
        rightAddon={
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary font-bold text-sm"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Back
          </button>
        }
      />

      <main className="max-w-6xl w-full mx-auto px-6 md:px-8 py-12 flex-grow">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: Configuration & Delivery */}
          <div className="flex-grow lg:w-2/3 space-y-10">
            {plan && (
              <div className="bg-primary/5 border border-primary/10 rounded-[2rem] p-6 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                  <img
                    src={plan.imageUrls?.[0] || MEDIA.THALI_NORTH}
                    alt={plan.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">
                    {kitchen?.kitchenName} · FSSAI {kitchen?.fssaiNumber || "Verified"}
                  </p>
                  <h2 className="text-xl font-black text-on-surface">{plan.title}</h2>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {plan.dietType.replace(/_/g, " ").toUpperCase()} · {plan.cuisineType}
                  </p>
                </div>
                {plan.trialPricePaise !== null && (
                  <div className="flex rounded-xl bg-white p-1 border border-outline-variant/20 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsTrial(true)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        isTrial ? "bg-primary text-white" : "text-on-surface-variant"
                      }`}
                    >
                      {plan.trialDays}d Trial
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsTrial(false)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        !isTrial ? "bg-primary text-white" : "text-on-surface-variant"
                      }`}
                    >
                      Plan
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Step 1: Plan Schedule */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-black text-sm">
                  1
                </span>
                <h2 className="text-2xl font-black tracking-tight">Schedule & Quantity</h2>
              </div>

              <div className="bg-surface-container-lowest p-6 md:p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm space-y-6">
                {!isTrial && (
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">
                      Duration
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {allowedDurations.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDurationDays(d)}
                          className={`px-5 py-3 rounded-2xl border-2 font-black text-sm transition-all ${
                            durationDays === d
                              ? "bg-primary text-white border-primary"
                              : "bg-surface-container-low border-outline-variant/20 text-on-surface"
                          }`}
                        >
                          {d} Days
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {plan?.mealSlot === "both" && (
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">
                      Meal Slot
                    </label>
                    <div className="flex gap-3">
                      {["lunch", "dinner", "both"].map((slotOpt) => (
                        <button
                          key={slotOpt}
                          type="button"
                          onClick={() => setMealSlot(slotOpt)}
                          className={`px-5 py-2.5 rounded-2xl border-2 font-bold text-xs uppercase ${
                            mealSlot === slotOpt
                              ? "bg-primary text-white border-primary"
                              : "bg-surface-container-low border-outline-variant/20"
                          }`}
                        >
                          {slotOpt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">
                      Start Date
                    </label>
                    <input
                      type="date"
                      min={todayIst()}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-surface-container-low border-2 border-outline-variant/20 rounded-2xl p-3.5 font-bold outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-on-surface-variant">
                      Tiffins per Slot
                    </label>
                    <div className="flex items-center justify-between bg-surface-container-low border-2 border-outline-variant/20 rounded-2xl p-2">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-10 h-10 rounded-xl bg-white font-black"
                      >
                        −
                      </button>
                      <span className="font-black text-lg">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                        className="w-10 h-10 rounded-xl bg-white font-black"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Step 2: Delivery Address */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-black text-sm">
                    2
                  </span>
                  <h2 className="text-2xl font-black tracking-tight">Delivery Address</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNewAddress((v) => !v)}
                  className="text-xs font-black text-primary hover:underline"
                >
                  {showNewAddress ? "Cancel" : "+ Add New Address"}
                </button>
              </div>

              <div className="space-y-3">
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-start justify-between gap-4 ${
                      selectedAddressId === addr.id
                        ? "bg-primary/5 border-primary"
                        : "bg-surface-container-lowest border-outline-variant/20"
                    }`}
                  >
                    <div>
                      <span className="text-xs font-black uppercase tracking-widest text-primary">{addr.label}</span>
                      <p className="font-bold text-sm mt-1">
                        {[addr.buildingPgName, addr.addressLine].filter(Boolean).join(", ")}
                      </p>
                      <p className="text-xs text-on-surface-variant mt-0.5">Pincode: {addr.pincode}</p>
                    </div>
                    {selectedAddressId === addr.id && (
                      <span className="material-symbols-outlined text-primary">check_circle</span>
                    )}
                  </button>
                ))}

                {(showNewAddress || addresses.length === 0) && (
                  <form
                    onSubmit={handleSaveAddress}
                    className="bg-surface-container-lowest p-6 rounded-[2rem] border border-outline-variant/20 space-y-4"
                  >
                    <h4 className="font-black text-sm">Add Delivery Address</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        placeholder="Label (Home / PG / Office)"
                        value={newAddr.label}
                        onChange={(e) => setNewAddr((p) => ({ ...p, label: e.target.value }))}
                        className="bg-surface-container-low rounded-xl p-3 text-sm outline-none border border-outline-variant/20"
                      />
                      <input
                        placeholder="Building / PG / Hostel Name"
                        value={newAddr.buildingPgName}
                        onChange={(e) => setNewAddr((p) => ({ ...p, buildingPgName: e.target.value }))}
                        className="bg-surface-container-low rounded-xl p-3 text-sm outline-none border border-outline-variant/20"
                      />
                    </div>
                    <input
                      required
                      minLength={5}
                      placeholder="Full street address & landmark"
                      value={newAddr.addressLine}
                      onChange={(e) => setNewAddr((p) => ({ ...p, addressLine: e.target.value }))}
                      className="w-full bg-surface-container-low rounded-xl p-3 text-sm outline-none border border-outline-variant/20"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        required
                        pattern="\d{6}"
                        maxLength={6}
                        placeholder="6-digit Pincode"
                        value={newAddr.pincode}
                        onChange={(e) => setNewAddr((p) => ({ ...p, pincode: e.target.value.replace(/\D/g, "") }))}
                        className="bg-surface-container-low rounded-xl p-3 text-sm outline-none border border-outline-variant/20"
                      />
                      <button
                        type="submit"
                        disabled={savingAddr}
                        className="sm:col-span-2 bg-secondary text-white font-black text-xs rounded-xl py-3 px-5"
                      >
                        {savingAddr ? "Saving..." : "Save & Select Address"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </section>
          </div>

          {/* Right: Server-Authoritative Order Summary */}
          <div className="lg:w-1/3">
            <aside className="sticky top-28 bg-surface-container-lowest border border-outline-variant/20 rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.07)] overflow-hidden">
              <div className="bg-primary p-6 text-on-primary">
                <h3 className="text-xl font-black">Server-Verified Quote</h3>
                <p className="text-xs opacity-85 mt-1">CGST Section 9(5) compliant breakdown</p>
              </div>
              <div className="p-6 space-y-5">
                {quoteLoading && <p className="text-sm text-on-surface-variant animate-pulse">Calculating exact quote...</p>}

                {quoteError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {quoteError}
                  </div>
                )}

                {quote && (
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">
                        Meals ({quote.totalMeals} · {quote.mealSlot})
                      </span>
                      <span className="font-bold">{formatInrPaise(quote.mealSubtotalPaise)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Delivery & Packaging</span>
                      <span className={quote.deliveryFeePaise === 0 ? "font-bold text-secondary" : "font-bold"}>
                        {quote.deliveryFeePaise === 0 ? "FREE" : formatInrPaise(quote.deliveryFeePaise)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-on-surface-variant">
                      <span>CGST (2.5%)</span>
                      <span>{formatInrPaise(quote.cgstPaise)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-on-surface-variant">
                      <span>SGST (2.5%)</span>
                      <span>{formatInrPaise(quote.sgstPaise)}</span>
                    </div>
                    <div className="flex justify-between pt-4 text-xl border-t border-outline-variant/15">
                      <span className="font-black">Total Payable</span>
                      <span className="font-black text-primary">{formatInrPaise(quote.totalPayablePaise)}</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant">
                      Valid from {quote.startDate} to {quote.endDate}
                    </p>
                  </div>
                )}

                {quoteData && isTrial && !quoteData.trialEligible && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800">
                    You have already availed a trial pack with this kitchen. Switch to a regular subscription plan above.
                  </div>
                )}

                {payError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {payError}
                  </div>
                )}

                {/* Local Dev Mock Razorpay Confirmation Box */}
                {pendingMockOrder ? (
                  <div className="p-4 rounded-2xl bg-secondary/10 border border-secondary/30 space-y-3">
                    <p className="text-xs font-black text-secondary uppercase tracking-wider">
                      Local Test Payment Mode
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      Order <span className="font-mono font-bold">{pendingMockOrder.razorpayOrderId}</span> created. Click
                      below to simulate Razorpay UPI capture & generate your GST Invoice.
                    </p>
                    <button
                      type="button"
                      disabled={paying}
                      onClick={async () => {
                        setPaying(true);
                        setPayError("");
                        try {
                          await handleCompleteVerification({
                            subscriptionId: pendingMockOrder.subscriptionId,
                            razorpayOrderId: pendingMockOrder.razorpayOrderId,
                            razorpayPaymentId: pendingMockOrder.devPaymentHint.razorpayPaymentId,
                            razorpaySignature: pendingMockOrder.devPaymentHint.razorpaySignature,
                          });
                        } catch (err) {
                          setPayError(err?.message || "Verification failed");
                        } finally {
                          setPaying(false);
                        }
                      }}
                      className="w-full py-3.5 rounded-xl bg-secondary text-white font-black text-sm"
                    >
                      {paying ? "Verifying..." : `Simulate Pay ${formatInrPaise(pendingMockOrder.amountPaise)}`}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={
                      paying ||
                      quoteLoading ||
                      !quote ||
                      !selectedAddressId ||
                      (isTrial && quoteData && !quoteData.trialEligible)
                    }
                    onClick={handleInitiatePayment}
                    className="w-full bg-primary disabled:opacity-50 py-4 rounded-2xl text-on-primary font-black text-base shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    {paying
                      ? "Initializing Razorpay..."
                      : isTrial
                        ? "Pay & Start Trial"
                        : "Pay via Razorpay UPI / Card"}
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                )}

                <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant/70 font-medium">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  Idempotent Razorpay Checkout · Instant GST Invoice
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default memo(Checkout);
