import { memo } from "react";

import { Navigate, useLocation } from "react-router-dom";

import Loading from "./Loading";
import { ROLES, useAuth } from "../../Context";
import constants from "../../helpers/constants";

/**
 * Role-based route guard backed by HttpOnly cookie auth state in Context.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string[]} [props.allowedRoles] - If omitted, any authenticated user is allowed.
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, isAuthLoading, role, hasRole } = useAuth();
  const location = useLocation();

  if (isAuthLoading) {
    return <Loading alwaysLoading />;
  }

  if (!isAuthenticated) {
    return <Navigate to={constants.route.login} replace state={{ from: location }} />;
  }

  if (allowedRoles && !hasRole(allowedRoles)) {
    const fallbackRoute = role === ROLES.PROVIDER ? constants.route.providerOverview : constants.route.discovery;
    return <Navigate to={fallbackRoute} replace />;
  }

  return children;
};

export default memo(ProtectedRoute);
