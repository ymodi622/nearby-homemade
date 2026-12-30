import envs from "./envs";

const apiUrl = envs?.API_URL;

const constants = {
  host: apiUrl,
  url: {
    otpSend: `${apiUrl}/auth/otp/send`,
    otpVerify: `${apiUrl}/auth/otp/verify`,
    refresh: `${apiUrl}/auth/refresh`,
    logout: `${apiUrl}/auth/logout`,
    userMe: `${apiUrl}/auth/me`,
    discoveryKitchens: `${apiUrl}/discovery/kitchens`,
    checkoutQuote: `${apiUrl}/checkout/quote`,
    checkoutInitiate: `${apiUrl}/checkout/initiate`,
    subscriptionsMe: `${apiUrl}/subscriptions/me`,
    providerPrepSheet: `${apiUrl}/provider/prep-sheet`,
    reviews: `${apiUrl}/reviews`,
  },
  route: {
    root: "/",
    landing: "/landing",
    login: "/login",
    registration: "/sign-up",
    userOnboarding: "/user/onboarding",
    discovery: "/discovery",
    kitchenDetails: "/kitchens/:id",
    planDescription: "/plan/:planId",
    checkout: "/checkout",
    dashboard: "/dashboard",
    myOrders: "/dashboard",
    userProfile: "/profile",
    providerDetails: "/provider-details",
    review: "/review",
    providerOverview: "/provider/overview",
    providerOnboarding: "/provider/onboarding",
    businessDetails: "/provider/business-details",
    verification: "/provider/verification",
    settings: "/settings",
    notifications: "/notifications",
    reports: "/reports",
    providerProfile: "/profile/provider",
    createPlan: "/provider/create-plan",
    menuManagement: "/provider/menu-management",
    subscriptions: "/provider/subscriptions",
    providerOrders: "/provider/orders",
    providerReviews: "/provider/reviews",
    changePassword: "/change-password",
  },
  getKitchenRoute: (id) => (id ? `/kitchens/${id}` : "/provider-details"),
  components: {
    methods: [
      { value: "GET", label: "GET" },
      { value: "PUT", label: "PUT" },
      { value: "POST", label: "POST" },
    ],
  },
};

export default constants;
