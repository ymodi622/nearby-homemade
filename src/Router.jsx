import { lazy, Suspense } from "react";

import { Link, Route, Routes } from "react-router-dom";

import Loading from "./components/common/Loading";
import ProtectedRoute from "./components/common/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import { ROLES } from "./Context";
import constants from "./helpers/constants";

const Login = lazy(() => import("./screens/login/Login"));
const Landing = lazy(() => import("./screens/landing/Landing"));
const Registration = lazy(() => import("./screens/registration/Registration"));
const Discovery = lazy(() => import("./screens/users/Discovery"));
const Checkout = lazy(() => import("./screens/users/Checkout"));
const ProviderDetails = lazy(() => import("./screens/users/ProviderDetails"));
const Review = lazy(() => import("./screens/users/Review"));
const Dashboard = lazy(() => import("./screens/users/Dashboard"));
const ProviderOverview = lazy(() => import("./screens/providers/Overview"));
const ProviderOnboarding = lazy(() => import("./screens/providers/OnBoarding"));
const BusinessDetails = lazy(() => import("./screens/providers/BusinessDetails"));
const Verification = lazy(() => import("./screens/providers/Verification"));
const ProviderProfile = lazy(() => import("./screens/providers/Profile"));
const CreatePlan = lazy(() => import("./screens/providers/CreatePlan"));
const MenuManagement = lazy(() => import("./screens/providers/MenuManagement"));
const ProviderSubscriptions = lazy(() => import("./screens/providers/Subscriptions"));
const ProviderOrders = lazy(() => import("./screens/providers/Orders"));
const ProviderReviews = lazy(() => import("./screens/providers/Reviews"));
const ProviderSettlements = lazy(() => import("./screens/providers/Settlements"));
const UserOnboarding = lazy(() => import("./screens/users/Onboarding"));
const PlanDescription = lazy(() => import("./screens/users/PlanDescription"));
const Settings = lazy(() => import("./screens/others/settings/Settings"));
const Passwords = lazy(() => import("./screens/others/settings/Passwords"));
const Notifications = lazy(() => import("./screens/others/notification/Notifications"));
const Reports = lazy(() => import("./screens/others/reports/Reports"));
const AdminVerifications = lazy(() => import("./screens/admin/Verifications"));

const SuspenseWrapper = ({ component }) => <Suspense fallback={<Loading alwaysLoading />}>{component}</Suspense>;

const DashboardWrapper = ({ component }) => (
  <DashboardLayout>
    <Suspense fallback={<Loading alwaysLoading />}>{component}</Suspense>
  </DashboardLayout>
);

const ProtectedWrapper = ({ component, allowedRoles, useDashboardLayout = false }) => {
  const content = useDashboardLayout ? <DashboardWrapper component={component} /> : <SuspenseWrapper component={component} />;
  return <ProtectedRoute allowedRoles={allowedRoles}>{content}</ProtectedRoute>;
};

const NotFound = () => (
  <div className="min-h-screen bg-surface text-on-surface flex flex-col items-center justify-center p-6 text-center">
    <span className="material-symbols-outlined text-6xl text-primary mb-4">explore_off</span>
    <h1 className="text-4xl font-extrabold font-headline mb-2">Page Not Found</h1>
    <p className="text-on-surface-variant max-w-md mb-6">
      The kitchen or page you are looking for does not exist or may have moved.
    </p>
    <Link
      to={constants.route.discovery}
      className="px-6 py-3 rounded-2xl bg-primary text-white font-bold text-sm hover:opacity-90 transition-opacity"
    >
      Explore Nearby Kitchens
    </Link>
  </div>
);

const CONSUMER_ROLES = [ROLES.CONSUMER, ROLES.ADMIN];
const PROVIDER_ROLES = [ROLES.PROVIDER, ROLES.ADMIN];
const ADMIN_ROLES = [ROLES.ADMIN];
const ANY_AUTHENTICATED_ROLE = [ROLES.CONSUMER, ROLES.PROVIDER, ROLES.RIDER, ROLES.ADMIN];

const Router = () => (
  <Routes>
    {/* Public Discovery & Marketing Routes */}
    <Route path={constants.route.root} element={<SuspenseWrapper component={<Landing />} />} />
    <Route path={constants.route.landing} element={<SuspenseWrapper component={<Landing />} />} />
    <Route path={constants.route.login} element={<SuspenseWrapper component={<Login />} />} />
    <Route path={constants.route.registration} element={<SuspenseWrapper component={<Registration />} />} />
    <Route path={constants.route.discovery} element={<SuspenseWrapper component={<Discovery />} />} />
    <Route path={constants.route.kitchenDetails} element={<SuspenseWrapper component={<ProviderDetails />} />} />
    <Route path={constants.route.providerDetails} element={<SuspenseWrapper component={<ProviderDetails />} />} />
    <Route path={constants.route.planDescription} element={<SuspenseWrapper component={<PlanDescription />} />} />

    {/* Consumer Protected Routes */}
    <Route
      path={constants.route.userOnboarding}
      element={<ProtectedWrapper component={<UserOnboarding />} allowedRoles={CONSUMER_ROLES} />}
    />
    <Route
      path={constants.route.checkout}
      element={<ProtectedWrapper component={<Checkout />} allowedRoles={CONSUMER_ROLES} />}
    />
    <Route
      path={constants.route.review}
      element={<ProtectedWrapper component={<Review />} allowedRoles={CONSUMER_ROLES} />}
    />
    <Route
      path={constants.route.dashboard}
      element={<ProtectedWrapper component={<Dashboard />} allowedRoles={CONSUMER_ROLES} />}
    />

    {/* Shared Authenticated Account Routes */}
    <Route
      path={constants.route.userProfile}
      element={<ProtectedWrapper component={<Settings />} allowedRoles={ANY_AUTHENTICATED_ROLE} useDashboardLayout />}
    />
    <Route
      path={constants.route.settings}
      element={<ProtectedWrapper component={<Settings />} allowedRoles={ANY_AUTHENTICATED_ROLE} useDashboardLayout />}
    />
    <Route
      path={constants.route.changePassword}
      element={<ProtectedWrapper component={<Passwords />} allowedRoles={ANY_AUTHENTICATED_ROLE} useDashboardLayout />}
    />
    <Route
      path={constants.route.notifications}
      element={<ProtectedWrapper component={<Notifications />} allowedRoles={ANY_AUTHENTICATED_ROLE} useDashboardLayout />}
    />
    <Route
      path={constants.route.reports}
      element={<ProtectedWrapper component={<Reports />} allowedRoles={ANY_AUTHENTICATED_ROLE} useDashboardLayout />}
    />

    {/* Kitchen Partner Onboarding & Protected Portal Routes */}
    <Route path={constants.route.providerOnboarding} element={<SuspenseWrapper component={<ProviderOnboarding />} />} />
    <Route
      path={constants.route.businessDetails}
      element={<ProtectedWrapper component={<BusinessDetails />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.verification}
      element={<ProtectedWrapper component={<Verification />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.providerOverview}
      element={<ProtectedWrapper component={<ProviderOverview />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.providerProfile}
      element={<ProtectedWrapper component={<ProviderProfile />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.createPlan}
      element={<ProtectedWrapper component={<CreatePlan />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.menuManagement}
      element={<ProtectedWrapper component={<MenuManagement />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.subscriptions}
      element={<ProtectedWrapper component={<ProviderSubscriptions />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.providerOrders}
      element={<ProtectedWrapper component={<ProviderOrders />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.providerReviews}
      element={<ProtectedWrapper component={<ProviderReviews />} allowedRoles={PROVIDER_ROLES} />}
    />
    <Route
      path={constants.route.providerSettlements}
      element={<ProtectedWrapper component={<ProviderSettlements />} allowedRoles={PROVIDER_ROLES} />}
    />

    {/* Admin & Ops Console Routes */}
    <Route
      path={constants.route.adminVerifications}
      element={<ProtectedWrapper component={<AdminVerifications />} allowedRoles={ADMIN_ROLES} />}
    />

    {/* Fallback */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default Router;
