import { useEffect, useRef, useState } from "react";

import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";

import envs from "./envs";

/**
 * Shared TanStack Query client with sane defaults for meal-subscription workflows.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: (failureCount, error) => {
        if (error?.status === 401 || error?.status === 403 || error?.status === 404) {
          return false;
        }
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});

/**
 * Normalized API error matching the backend envelope: { code, message, details, requestId }.
 */
export class ApiError extends Error {
  constructor(message, { status = 500, code = "INTERNAL_ERROR", details = null, requestId = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.requestId = requestId;
  }
}

/**
 * Builds a query string using native URLSearchParams (ESM-safe, no CommonJS `qs`).
 * @param {Record<string, unknown>} [params]
 * @returns {string}
 */
export function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    if (Array.isArray(value)) {
      value.forEach((item) => searchParams.append(key, String(item)));
    } else {
      searchParams.set(key, String(value));
    }
  });
  const str = searchParams.toString();
  return str ? `?${str}` : "";
}

/**
 * Core HTTP client using `credentials: "include"` for HttpOnly refresh/access cookies.
 *
 * @template T
 * @param {string} path - Relative API path (e.g. "/discovery/kitchens") or absolute URL.
 * @param {object} [options]
 * @param {"GET"|"POST"|"PUT"|"PATCH"|"DELETE"} [options.method="GET"]
 * @param {Record<string, unknown>} [options.params]
 * @param {unknown} [options.body]
 * @param {Record<string, string>} [options.headers]
 * @param {string} [options.idempotencyKey]
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<T>}
 */
let refreshPromise = null;

async function attemptSessionRefresh(baseUrl) {
  if (!refreshPromise) {
    refreshPromise = fetch(`${baseUrl}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { Accept: "application/json" },
    })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function apiRequest(
  path,
  { method = "GET", params, body, headers = {}, idempotencyKey, signal, _retried = false } = {}
) {
  const baseUrl = envs.API_URL.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("http") ? path : `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
  const url = `${normalizedPath}${buildQueryString(params)}`;

  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const requestHeaders = {
    Accept: "application/json",
    ...(!isFormData && body !== undefined ? { "Content-Type": "application/json" } : {}),
    ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    ...headers,
  };

  const response = await fetch(url, {
    method,
    credentials: "include",
    headers: requestHeaders,
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
    signal,
  });

  const isAuthEndpoint = normalizedPath.includes("/auth/");
  if (response.status === 401 && !_retried && !isAuthEndpoint) {
    const refreshed = await attemptSessionRefresh(baseUrl);
    if (refreshed) {
      return apiRequest(path, { method, params, body, headers, idempotencyKey, signal, _retried: true });
    }
  }

  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await response.json().catch(() => null) : await response.text().catch(() => null);

  if (!response.ok) {
    throw new ApiError(payload?.message || response.statusText || "Request failed", {
      status: response.status,
      code: payload?.code || `HTTP_${response.status}`,
      details: payload?.details || null,
      requestId: payload?.requestId || response.headers.get("x-request-id"),
    });
  }

  return payload;
}

export const apiClient = {
  get: (path, options = {}) => apiRequest(path, { ...options, method: "GET" }),
  post: (path, body, options = {}) => apiRequest(path, { ...options, method: "POST", body }),
  put: (path, body, options = {}) => apiRequest(path, { ...options, method: "PUT", body }),
  patch: (path, body, options = {}) => apiRequest(path, { ...options, method: "PATCH", body }),
  delete: (path, options = {}) => apiRequest(path, { ...options, method: "DELETE" }),
};

/**
 * Centralized query keys for cache invalidation across modules.
 */
export const queryKeys = {
  me: ["auth", "me"],
  userPreferences: ["users", "me", "preferences"],
  userAddresses: ["users", "me", "addresses"],
  providerMe: ["provider", "me"],
  providerPlans: ["provider", "plans"],
  providerPlan: (id) => ["provider", "plans", id],
  providerHolidays: ["provider", "holidays"],
  adminProviders: (status) => ["admin", "providers", status || "all"],
  adminProviderDetail: (id) => ["admin", "providers", "detail", id],
  kitchens: (filters) => ["discovery", "kitchens", filters || {}],
  kitchen: (id) => ["kitchens", id],
  plan: (id) => ["plans", id],
  subscriptions: ["subscriptions", "me"],
  subscriptionCalendar: (id) => ["subscriptions", id, "calendar"],
  userWallet: ["subscriptions", "wallet"],
  userOrders: ["orders", "me"],
  providerOverview: ["provider", "overview"],
  providerSubscriptions: (status) => ["provider", "subscriptions", status || "all"],
  providerPrepSheet: (date, slot) => ["provider", "prep-sheet", date, slot],
  providerOrders: (filters) => ["provider", "orders", filters || {}],
  providerReviews: (filters) => ["provider", "reviews", filters || {}],
  eligibleReviewOrders: ["reviews", "eligible-orders"],
  myReviews: ["reviews", "me"],
  kitchenReviews: (id) => ["kitchens", id, "reviews"],
  notifications: ["notifications", "me"],
  notificationPreferences: ["notifications", "preferences"],
  mySupportTickets: ["support", "tickets", "me"],
  adminSupportTickets: (status) => ["admin", "support", "tickets", status || "all"],
  providerSettlements: ["provider", "settlements"],
  adminSettlements: (status) => ["admin", "settlements", status || "all"],
  adminReviews: ["admin", "reviews"],
};

/**
 * Subscribes to a backend Server-Sent Events (SSE) endpoint with HttpOnly cookie auth.
 */
export function useOrderEventStream(path, { enabled = true, onEvent } = {}) {
  const [connected, setConnected] = useState(false);
  const onEventRef = useRef(onEvent);

  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  useEffect(() => {
    if (!enabled || typeof EventSource === "undefined") {
      setConnected(false);
      return undefined;
    }

    const baseUrl = envs.API_URL.replace(/\/+$/, "");
    const url = path.startsWith("http") ? path : `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
    const source = new EventSource(url, { withCredentials: true });

    const handleOpen = () => setConnected(true);
    const handleError = () => setConnected(false);
    const handleEvent = (event) => {
      try {
        const parsed = event.data ? JSON.parse(event.data) : null;
        onEventRef.current?.(parsed, event.type);
      } catch {
        onEventRef.current?.(null, event.type);
      }
    };

    source.addEventListener("open", handleOpen);
    source.addEventListener("error", handleError);
    source.addEventListener("order.status_updated", handleEvent);
    source.addEventListener("batch.generated", handleEvent);

    return () => {
      source.removeEventListener("open", handleOpen);
      source.removeEventListener("error", handleError);
      source.removeEventListener("order.status_updated", handleEvent);
      source.removeEventListener("batch.generated", handleEvent);
      source.close();
      setConnected(false);
    };
  }, [path, enabled]);

  return { connected };
}

/**
 * Convenience TanStack Query wrapper for GET endpoints.
 */
export function useApiQuery(queryKey, path, { params, enabled = true, ...queryOptions } = {}) {
  return useQuery({
    queryKey,
    queryFn: ({ signal }) => apiClient.get(path, { params, signal }),
    enabled,
    ...queryOptions,
  });
}

/**
 * Convenience TanStack Mutation wrapper for write endpoints.
 */
export function useApiMutation(path, { method = "POST", ...mutationOptions } = {}) {
  return useMutation({
    mutationFn: (variables) => {
      const targetPath = typeof path === "function" ? path(variables) : path;
      const body = variables?.body !== undefined ? variables.body : variables;
      const idempotencyKey = variables?.idempotencyKey;
      return apiRequest(targetPath, { method, body, idempotencyKey });
    },
    ...mutationOptions,
  });
}

export default apiClient;
