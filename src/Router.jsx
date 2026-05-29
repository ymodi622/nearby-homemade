import { lazy, Suspense } from "react";

import { Routes, Route } from "react-router-dom";

import constants from "./helpers/constants";
import Loading from "./components/common/Loading";

const Login = lazy(() => import("./screens/login/Login"));
const Landing = lazy(() => import("./screens/landing/Landing"));
const Registration = lazy(() => import("./screens/registration/Registration"));
const Discovery = lazy(() => import("./screens/users/Discovery"));
const Checkout = lazy(() => import("./screens/users/Checkout"));
const MyOrders = lazy(() => import("./screens/users/MyOrders"));
const ProviderDetails = lazy(() => import("./screens/users/ProviderDetails"));
const Review = lazy(() => import("./screens/users/Review"));
const ProviderOverview = lazy(() => import("./screens/providers/Overview"));
const ProviderOnboarding = lazy(() => import("./screens/providers/OnBoarding"));
const BusinessDetails = lazy(() => import("./screens/providers/BusinessDetails"));
// const MenuAndPlans = lazy(() => import("./screens/providers/MenuAndPlans"));
const Verification = lazy(() => import("./screens/providers/Verification"));
const ProviderProfile = lazy(() => import("./screens/providers/Profile"));
const UserProfile = lazy(() => import("./screens/users/Profile"));
const Preferences = lazy(() => import("./screens/users/Preferences"));
const CreatePlan = lazy(() => import("./screens/providers/CreatePlan"));
const MenuManagement = lazy(() => import("./screens/providers/MenuManagement"));
const Subscriptions = lazy(() => import("./screens/providers/Subscriptions"));

const SuspenseWrapper = ({ component }) => <Suspense fallback={<Loading alwaysLoading />}>{component}</Suspense>;

const Router = () => {
  return (
    <Routes>
      <Route path={constants.route.root} element={<SuspenseWrapper component={<Landing />} />} />
      <Route path={constants.route.landing} element={<SuspenseWrapper component={<Landing />} />} />
      <Route path={constants.route.login} element={<SuspenseWrapper component={<Login />} />} />
      <Route path={constants.route.registration} element={<SuspenseWrapper component={<Registration />} />} />
      <Route path={constants.route.discovery} element={<SuspenseWrapper component={<Discovery />} />} />
      <Route path={constants.route.checkout} element={<SuspenseWrapper component={<Checkout />} />} />
      <Route path={constants.route.myOrders} element={<SuspenseWrapper component={<MyOrders />} />} />
      <Route path={constants.route.providerDetails} element={<SuspenseWrapper component={<ProviderDetails />} />} />
      <Route path={constants.route.review} element={<SuspenseWrapper component={<Review />} />} />
      <Route path={constants.route.providerOverview} element={<SuspenseWrapper component={<ProviderOverview />} />} />
      <Route path={constants.route.providerOnboarding} element={<SuspenseWrapper component={<ProviderOnboarding />} />} />
      <Route path={constants.route.businessDetails} element={<SuspenseWrapper component={<BusinessDetails />} />} />
      <Route path={constants.route.verification} element={<SuspenseWrapper component={<Verification />} />} />
      <Route path={constants.route.preferences} element={<SuspenseWrapper component={<Preferences />} />} />
      <Route path={constants.route.userProfile} element={<SuspenseWrapper component={<UserProfile />} />} />
      <Route path={constants.route.providerProfile} element={<SuspenseWrapper component={<ProviderProfile />} />} />
      <Route path={constants.route.createPlan} element={<SuspenseWrapper component={<CreatePlan />} />} />
      <Route path={constants.route.menuManagement} element={<SuspenseWrapper component={<MenuManagement />} />} />
      <Route path={constants.route.subscriptions} element={<SuspenseWrapper component={<Subscriptions />} />} />
    </Routes>
  );
};

export default Router;