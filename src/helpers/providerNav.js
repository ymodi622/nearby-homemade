import constants from "./constants";

/**
 * Provider sidebar navigation items.
 * Shared across all provider dashboard screens.
 */
export const PROVIDER_NAV_ITEMS = [
  { id: "overview", icon: "dashboard", label: "Overview" },
  { id: "menu", icon: "restaurant_menu", label: "Menu Management" },
  { id: "subscriptions", icon: "card_membership", label: "Subscriptions" },
  { id: "orders", icon: "receipt_long", label: "Orders" },
  { id: "reviews", icon: "star", label: "Reviews" },
  { id: "settlements", icon: "account_balance_wallet", label: "Settlements" },
  { id: "availability", icon: "toggle_on", label: "Availability" },
];

/**
 * Shared tab-change handler for provider sidebar navigation.
 * Maps sidebar tab ids to their corresponding routes.
 *
 * @param {function} navigate - react-router navigate function
 * @param {string} id - the tab id that was clicked
 */
export function handleProviderTabChange(navigate, id) {
  if (id === "overview") navigate(constants.route.providerOverview);
  else if (id === "menu") navigate(constants.route.menuManagement);
  else if (id === "subscriptions") navigate(constants.route.subscriptions);
  else if (id === "orders") navigate(constants.route.providerOrders);
  else if (id === "reviews") navigate(constants.route.providerReviews);
  else if (id === "settlements") navigate(constants.route.providerSettlements);
  else if (id === "availability") navigate(constants.route.menuManagement);
}
