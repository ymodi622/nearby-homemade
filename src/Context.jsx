import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { apiClient, queryClient, queryKeys } from "./helpers/queries";

export const ROLES = {
  CONSUMER: "consumer",
  PROVIDER: "provider",
  RIDER: "rider",
  ADMIN: "admin",
};

export const Context = createContext({});

export const Provider = ({ children }) => {
  const [loadingCounter, setLoadingCounter] = useState(0);
  const [isOnline, setIsOnline] = useState(typeof navigator !== "undefined" ? navigator.onLine : true);
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    setIsAuthLoading(true);
    try {
      const data = await apiClient.get("/auth/me");
      setUser(data?.user ?? data ?? null);
    } catch {
      setUser(null);
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const login = useCallback((authenticatedUser) => {
    setUser(authenticatedUser);
    queryClient.setQueryData(queryKeys.me, authenticatedUser);
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiClient.post("/auth/logout");
    } catch {
      // Clear local session state even if network/cookie is already expired.
    } finally {
      setUser(null);
      queryClient.clear();
    }
  }, []);

  const hasRole = useCallback(
    (allowedRoles) => {
      if (!allowedRoles || allowedRoles.length === 0) return true;
      if (!user?.role) return false;
      return allowedRoles.includes(user.role);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      loadingCounter,
      setLoadingCounter,
      isOnline,
      setIsOnline,
      user,
      role: user?.role ?? null,
      isAuthenticated: Boolean(user),
      isAuthLoading,
      login,
      logout,
      refreshSession,
      hasRole,
    }),
    [loadingCounter, isOnline, user, isAuthLoading, login, logout, refreshSession, hasRole]
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export const useAuth = () => useContext(Context);

export default Context;
