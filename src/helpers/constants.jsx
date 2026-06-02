import envs from "./envs";

const host = envs?.CMS_HOST;

const constants = {
  host,
  url: {
    register: `${host}/custom/register`,
    login: `${host}/auth/local`,
    userMe: `${host}/users/me`,
  },
  route: {
    root: "/",
    landing: "/landing",
    login: "/login",
    registration: "/sign-up",
    userOnboarding: "/user/onboarding",
    discovery: "/discovery",
    planDescription: "/plan/:planId",
    checkout: "/checkout",
    dashboard: "/dashboard",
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
    changePassword: "/change-password",
  },
  components: {
    methods: [
      { value: "GET", label: "GET" },
      { value: "PUT", label: "PUT" },
      { value: "POST", label: "POST" },
    ],
  },
};

export default constants;
