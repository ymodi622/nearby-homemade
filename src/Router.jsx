import { lazy, Suspense } from "react";

import { Routes, Route } from "react-router-dom";

import Loading from "./components/common/Loading";
import DashboardLayout from "./components/layout/DashboardLayout";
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
const UserOnboarding = lazy(() => import("./screens/users/Onboarding"));
const PlanDescription = lazy(() => import("./screens/users/PlanDescription"));
const Settings = lazy(() => import("./screens/others/settings/Settings"));
const Notifications = lazy(() => import("./screens/others/notification/Notifications"));
const Reports = lazy(() => import("./screens/others/reports/Reports"));

const SuspenseWrapper = ({ component }) => <Suspense fallback={<Loading alwaysLoading />}>{component}</Suspense>;
const DashboardWrapper = ({ component }) => (
  <DashboardLayout>
    <Suspense fallback={<Loading alwaysLoading />}>{component}</Suspense>
  </DashboardLayout>
);

const Router = () => {
  return (
    <Routes>
      <Route path={constants.route.root} element={<SuspenseWrapper component={<Landing />} />} />
      <Route path={constants.route.landing} element={<SuspenseWrapper component={<Landing />} />} />
      <Route path={constants.route.login} element={<SuspenseWrapper component={<Login />} />} />
      <Route path={constants.route.registration} element={<SuspenseWrapper component={<Registration />} />} />
      <Route path={constants.route.userOnboarding} element={<SuspenseWrapper component={<UserOnboarding />} />} />
      <Route path={constants.route.discovery} element={<SuspenseWrapper component={<Discovery />} />} />
      <Route path={constants.route.checkout} element={<SuspenseWrapper component={<Checkout />} />} />
      <Route path={constants.route.providerDetails} element={<SuspenseWrapper component={<ProviderDetails />} />} />
      <Route path={constants.route.planDescription} element={<SuspenseWrapper component={<PlanDescription />} />} />
      <Route path={constants.route.review} element={<SuspenseWrapper component={<Review />} />} />
      <Route path={constants.route.dashboard} element={<SuspenseWrapper component={<Dashboard />} />} />
      <Route path={constants.route.providerOverview} element={<SuspenseWrapper component={<ProviderOverview />} />} />
      <Route path={constants.route.providerOnboarding} element={<SuspenseWrapper component={<ProviderOnboarding />} />} />
      <Route path={constants.route.businessDetails} element={<SuspenseWrapper component={<BusinessDetails />} />} />
      <Route path={constants.route.verification} element={<SuspenseWrapper component={<Verification />} />} />
      <Route path={constants.route.settings} element={<DashboardWrapper component={<Settings />} />} />
      <Route path={constants.route.notifications} element={<DashboardWrapper component={<Notifications />} />} />
      <Route path={constants.route.reports} element={<DashboardWrapper component={<Reports />} />} />
      <Route path={constants.route.providerProfile} element={<SuspenseWrapper component={<ProviderProfile />} />} />
      <Route path={constants.route.createPlan} element={<SuspenseWrapper component={<CreatePlan />} />} />
      <Route path={constants.route.menuManagement} element={<SuspenseWrapper component={<MenuManagement />} />} />
    </Routes>
  );
};

export default Router;
