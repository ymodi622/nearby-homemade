import { memo, useMemo, useState } from "react";

import { useNavigate } from "react-router-dom";

import { MediumCard, SmallCard } from "../../components/common/TiffinCards";
import Footer from "../../components/layout/Footer";
import Header from "../../components/layout/Header";
import { useAuth } from "../../Context";
import constants from "../../helpers/constants";
import MEDIA from "../../helpers/media";
import { queryKeys, useApiQuery } from "../../helpers/queries";

const TRENDING_CHIPS = ["Pure Veg", "Jain", "Gujarati", "North Indian", "South Indian", "High-Protein"];

const LOCATION_PRESETS = [
  { id: "all", label: "All Verified Areas", lat: null, lng: null },
  { id: "ahmedabad", label: "Navrangpura, Ahmedabad", lat: 23.0365, lng: 72.5611 },
  { id: "bangalore", label: "JP Nagar, Bangalore", lat: 12.9063, lng: 77.5857 },
  { id: "pune", label: "FC Road, Pune", lat: 18.5204, lng: 73.8567 },
  { id: "mumbai", label: "Bandra West, Mumbai", lat: 19.076, lng: 72.8777 },
];

const DIET_OPTIONS = [
  { value: "", label: "All Diets" },
  { value: "pure_veg", label: "Pure Veg" },
  { value: "jain", label: "Jain" },
  { value: "eggetarian", label: "Eggetarian" },
  { value: "non_veg", label: "Non-Veg" },
];

const SLOT_OPTIONS = [
  { value: "", label: "All Slots" },
  { value: "lunch", label: "Lunch" },
  { value: "dinner", label: "Dinner" },
  { value: "both", label: "Both" },
];

const SORT_OPTIONS = [
  { value: "match", label: "Best Match" },
  { value: "rating", label: "Top Rated" },
  { value: "price_asc", label: "Lowest Price" },
  { value: "distance", label: "Nearest" },
];

function formatInrFromPaise(paise) {
  return `₹${Math.round((paise || 0) / 100)}`;
}

function pickKitchenImage(kitchen) {
  const firstImg = kitchen.featuredPlan?.imageUrls?.[0];
  if (firstImg) return firstImg;
  const cuisine = (kitchen.featuredPlan?.cuisineType || kitchen.cuisines?.[0] || "").toLowerCase();
  if (cuisine.includes("gujarati")) return MEDIA.THALI_GUJARATI;
  if (cuisine.includes("jain")) return MEDIA.THALI_JAIN;
  if (cuisine.includes("south")) return MEDIA.THALI_SOUTH;
  return MEDIA.THALI_NORTH;
}

const Discovery = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [search, setSearch] = useState("");
  const [diet, setDiet] = useState("");
  const [slot, setSlot] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [trialOnly, setTrialOnly] = useState(false);
  const [sort, setSort] = useState("match");
  const [selectedLoc, setSelectedLoc] = useState(LOCATION_PRESETS[0]);

  const filters = useMemo(
    () => ({
      lat: selectedLoc.lat ?? undefined,
      lng: selectedLoc.lng ?? undefined,
      slot: slot || undefined,
      diet: diet || undefined,
      maxBudget: maxBudget ? Number(maxBudget) : undefined,
      trialOnly: trialOnly ? "true" : undefined,
      search: search.trim() || undefined,
      sort,
    }),
    [selectedLoc, slot, diet, maxBudget, trialOnly, search, sort]
  );

  const { data, isLoading, isError, error, refetch } = useApiQuery(
    queryKeys.kitchens(filters),
    "/discovery/kitchens",
    { params: filters }
  );

  const kitchens = data?.kitchens ?? [];
  const topMatched = kitchens.slice(0, 2);
  const remaining = kitchens.slice(2);

  const handleUseGps = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setSelectedLoc({
        id: "gps",
        label: "Current GPS Location",
        lat: Number(pos.coords.latitude.toFixed(5)),
        lng: Number(pos.coords.longitude.toFixed(5)),
      });
    });
  };

  const resetFilters = () => {
    setSearch("");
    setDiet("");
    setSlot("");
    setMaxBudget("");
    setTrialOnly(false);
    setSort("match");
    setSelectedLoc(LOCATION_PRESETS[0]);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen font-manrope selection:bg-primary/20 selection:text-primary relative overflow-hidden flex flex-col">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary-container/20 rounded-full blur-[120px] mix-blend-multiply" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-secondary-container/15 rounded-full blur-[150px] mix-blend-multiply" />
        <div className="absolute inset-0 opacity-[0.03] bg-texture-stardust mix-blend-overlay" />
      </div>

      <Header
        navItems={[]}
        rightAddon={
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-surface-container/60 px-4 py-2 rounded-full text-xs font-bold text-on-surface border border-outline-variant/15 shadow-sm">
              <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
              <select
                aria-label="Select delivery area"
                value={selectedLoc.id}
                onChange={(e) => {
                  const found = LOCATION_PRESETS.find((p) => p.id === e.target.value);
                  if (found) setSelectedLoc(found);
                }}
                className="bg-transparent outline-none font-bold text-xs cursor-pointer pr-1"
              >
                {selectedLoc.id === "gps" && <option value="gps">Current GPS Location</option>}
                {LOCATION_PRESETS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleUseGps}
                title="Use my GPS location"
                className="text-primary hover:opacity-80 flex items-center"
              >
                <span className="material-symbols-outlined text-[16px]">my_location</span>
              </button>
            </div>

            {isAuthenticated ? (
              <div className="flex items-center gap-3 pl-3 border-l border-outline-variant/30">
                <button
                  type="button"
                  onClick={() => navigate(constants.route.userOnboarding)}
                  className="hidden md:inline-flex items-center gap-1 text-[11px] font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full hover:bg-primary/15"
                >
                  <span className="material-symbols-outlined text-sm">tune</span>
                  Taste Profile
                </button>
                <div
                  onClick={() => navigate(constants.route.dashboard)}
                  className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:border-primary transition-colors shadow-sm"
                  title={user?.fullName || "My Dashboard"}
                >
                  <img className="w-full h-full object-cover" alt="User avatar" src={MEDIA.AVATAR_USER} />
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => navigate(constants.route.login)}
                className="px-4 py-2 rounded-full bg-primary text-white text-xs font-black"
              >
                Sign In
              </button>
            )}
          </div>
        }
      />

      <main className="relative z-10 max-w-screen-2xl w-full mx-auto px-6 md:px-8 pt-10 pb-24">
        <section className="mb-10 max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-6 text-on-surface">
            Find your daily homemade tiffin
          </h1>
          <div className="bg-surface-container-lowest rounded-[2rem] shadow-xl shadow-surface-container-high/40 flex items-center gap-3 border border-outline-variant/10 p-2">
            <div className="flex-grow flex items-center px-4 gap-3">
              <span className="material-symbols-outlined text-on-surface-variant text-xl shrink-0">search</span>
              <input
                className="w-full bg-transparent border-none outline-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/40 py-3.5 font-semibold text-base"
                placeholder="Search home kitchens, Gujarati, Jain, low-oil thalis…"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-wider mr-1">
              Popular:
            </span>
            {TRENDING_CHIPS.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => setSearch(search === word ? "" : word)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  search === word
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-surface-container border-outline-variant/10 text-on-surface-variant hover:border-primary/30 hover:text-primary"
                }`}
              >
                {word}
              </button>
            ))}
          </div>
        </section>

        {/* Filter & Sort Controls */}
        <section className="mb-12 bg-surface-container-lowest/90 backdrop-blur-md rounded-[2rem] p-4 md:p-5 border border-outline-variant/15 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by diet"
              value={diet}
              onChange={(e) => setDiet(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs font-bold outline-none"
            >
              {DIET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by meal slot"
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs font-bold outline-none"
            >
              {SLOT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Max price per meal"
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs font-bold outline-none"
            >
              <option value="">Any Budget</option>
              <option value="120">Under ₹120/meal</option>
              <option value="150">Under ₹150/meal</option>
              <option value="200">Under ₹200/meal</option>
            </select>

            <button
              type="button"
              onClick={() => setTrialOnly((v) => !v)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                trialOnly
                  ? "bg-primary text-white border-primary"
                  : "bg-surface-container-low border-outline-variant/20 text-on-surface-variant"
              }`}
            >
              <span className="material-symbols-outlined text-sm">science</span>
              3-Day Trial Available
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-on-surface-variant">Sort:</span>
            <select
              aria-label="Sort kitchens"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs font-bold outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-64 rounded-[2.5rem] bg-surface-container-lowest border border-outline-variant/10 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="rounded-[2rem] bg-red-50 border border-red-200 p-8 text-center max-w-xl mx-auto">
            <span className="material-symbols-outlined text-4xl text-red-500 mb-2">cloud_off</span>
            <h3 className="text-lg font-black text-red-800 mb-1">Could not load kitchens</h3>
            <p className="text-sm text-red-700 mb-4">{error?.message || "Please check your connection."}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && kitchens.length === 0 && (
          <div className="rounded-[2.5rem] bg-surface-container-lowest border border-outline-variant/20 p-12 text-center max-w-xl mx-auto">
            <span className="material-symbols-outlined text-5xl text-primary mb-3">soup_kitchen</span>
            <h3 className="text-2xl font-black mb-2">No verified kitchens match right now</h3>
            <p className="text-sm text-on-surface-variant mb-6">
              Try clearing your filters or switching to &ldquo;All Verified Areas&rdquo; to explore FSSAI-verified homemakers.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 rounded-2xl bg-primary text-white font-black text-sm"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Top Matched Kitchens */}
        {!isLoading && !isError && topMatched.length > 0 && (
          <section className="mb-16">
            <div className="flex justify-between items-end mb-8 pb-4 border-b border-outline-variant/20">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-on-surface">Top Taste Matches For You</h2>
                <p className="text-on-surface-variant text-sm font-medium mt-1">
                  Ranked by our 100-point Match Score (diet, oil, spice, cuisine, budget & proximity).
                </p>
              </div>
              <span className="text-xs font-black text-secondary bg-secondary/10 px-4 py-2 rounded-full">
                {data?.total ?? kitchens.length} FSSAI Verified Kitchens
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {topMatched.map((k) => {
                const tags = [
                  {
                    label: k.featuredPlan.dietType.replace(/_/g, " ").toUpperCase(),
                    color: "text-secondary bg-secondary/10 border border-secondary/20",
                  },
                  ...k.matchReasons.slice(0, 2).map((reason) => ({
                    label: reason.toUpperCase(),
                    color: "text-primary bg-primary/10 border border-primary/20",
                  })),
                ];
                return (
                  <MediumCard
                    key={k.id}
                    id={k.slug || k.id}
                    img={pickKitchenImage(k)}
                    name={k.kitchenName}
                    rating={k.ratingCount > 0 ? k.avgRating.toFixed(1) : "New"}
                    desc={
                      k.featuredPlan.description ||
                      `${k.featuredPlan.title} · ${k.cuisines.join(", ") || k.featuredPlan.cuisineType}${
                        k.distanceMeters !== null ? ` · ${(k.distanceMeters / 1000).toFixed(1)} km away` : ""
                      }`
                    }
                    match={`${k.matchScore}%`}
                    tags={tags}
                    price={formatInrFromPaise(k.startingPricePaise)}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* More Verified Kitchens */}
        {!isLoading && !isError && remaining.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black tracking-tight text-on-surface">More Nearby Home Kitchens</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {remaining.map((k) => (
                <SmallCard
                  key={k.id}
                  id={k.slug || k.id}
                  img={pickKitchenImage(k)}
                  name={k.kitchenName}
                  rating={k.ratingCount > 0 ? k.avgRating.toFixed(1) : "New"}
                  cuisine={`${k.cuisines.slice(0, 2).join(", ") || k.featuredPlan.cuisineType} • ${k.matchScore}% Match`}
                  dist={k.distanceMeters !== null ? `${(k.distanceMeters / 1000).toFixed(1)} km` : k.city || "Local"}
                  price={`${formatInrFromPaise(k.startingPricePaise)}/meal`}
                  type={k.kitchenType === "homemaker" ? "Home Kitchen" : "Tiffin Vendor"}
                  badge={
                    k.hasTrial
                      ? { label: `Trial ₹${Math.round(k.trialPricePaise / 100)}`, color: "bg-primary text-white" }
                      : { label: "FSSAI Verified", color: "bg-secondary text-white" }
                  }
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <div className="relative z-10 mt-auto">
        <Footer />
      </div>
    </div>
  );
};

export default memo(Discovery);
