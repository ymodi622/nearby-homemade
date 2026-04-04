import { lazy, Suspense } from "react";

import { Routes, Route } from "react-router-dom";

import constants from "./helpers/constants";
import Loading from "./components/common/Loading";

const Login = lazy(() => import("./screens/login/Login"));
const Landing = lazy(() => import("./screens/landing/Landing"));


const SuspenseWrapper = ({ component }) => <Suspense fallback={<Loading alwaysLoading />}>{component}</Suspense>;

const Router = () => {
  return (
    <Routes>
      <Route path={constants.route.landing} element={<SuspenseWrapper component={<Landing />} />} />
      <Route path={constants.route.login} element={<SuspenseWrapper component={<Login />} />} />
    </Routes>
  );
};

export default Router;