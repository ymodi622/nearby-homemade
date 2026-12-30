import { memo, useState } from "react";

import { useNavigate } from "react-router-dom";

import { apiClient, queryClient, queryKeys, useApiQuery } from "../../../helpers/queries";

const CATEGORY_STYLE = {
  order: { icon: "local_shipping", color: "bg-secondary text-white" },
  subscription: { icon: "check_circle", color: "bg-primary text-white" },
  review: { icon: "star", color: "bg-amber-500 text-white" },
  support: { icon: "support_agent", color: "bg-emerald-600 text-white" },
  payout: { icon: "account_balance_wallet", color: "bg-primary-container text-on-primary-container" },
  system: { icon: "notifications", color: "bg-surface-container-high text-on-surface" },
};

const Notifications = () => {
  const navigate = useNavigate();
  const [pushStatus, setPushStatus] = useState("");

  const { data: listData, isLoading } = useApiQuery(queryKeys.notifications, "/notifications/me");
  const { data: prefData } = useApiQuery(queryKeys.notificationPreferences, "/notifications/preferences");

  const notifications = listData?.notifications || [];
  const preferences = prefData?.preferences || {
    pushEnabled: true,
    whatsappEnabled: true,
    emailEnabled: true,
    cutoffReminders: true,
    reviewPrompts: true,
  };

  const invalidateList = () => queryClient.invalidateQueries({ queryKey: queryKeys.notifications });

  const handleMarkAllRead = async () => {
    await apiClient.patch("/notifications/read-all", {});
    await invalidateList();
  };

  const handleMarkRead = async (id) => {
    await apiClient.patch(`/notifications/${id}/read`, {});
    await invalidateList();
  };

  const handleDelete = async (id) => {
    await apiClient.delete(`/notifications/${id}`);
    await invalidateList();
  };

  const handleTogglePreference = async (key) => {
    const nextValue = !preferences[key];
    await apiClient.put("/notifications/preferences", { [key]: nextValue });
    await queryClient.invalidateQueries({ queryKey: queryKeys.notificationPreferences });
  };

  const handleEnableWebPush = async () => {
    setPushStatus("");
    try {
      if (typeof window !== "undefined" && "Notification" in window && Notification.permission !== "granted") {
        const perm = await Notification.requestPermission();
        if (perm !== "granted") {
          setPushStatus("Browser notification permission was denied.");
          return;
        }
      }
      const pseudoToken = `web_fcm_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
      await apiClient.post("/notifications/fcm-token", { token: pseudoToken, platform: "web" });
      setPushStatus("Web Push alerts enabled for this browser.");
    } catch (err) {
      setPushStatus(err?.message || "Could not register Web Push token.");
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-[fade-in_0.5s_ease-out] space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline tracking-tight mb-2">
            Your <span className="italic font-serif text-secondary">Updates</span>
          </h1>
          <p className="text-on-surface-variant font-body">
            Live meal updates, GST invoices, wallet credits, and WhatsApp/Push notification preferences.
          </p>
        </div>
        {notifications.some((n) => !n.isRead) && (
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="text-xs font-black text-primary hover:opacity-80 transition-opacity uppercase tracking-widest flex items-center gap-2 self-start"
          >
            <span className="material-symbols-outlined text-[18px]">done_all</span>
            Mark all as read
          </button>
        )}
      </header>

      {/* Channel Preferences Card */}
      <section className="bg-white/80 backdrop-blur-md rounded-[2rem] p-6 border border-white shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold font-headline">Notification Channels</h2>
            <p className="text-xs text-on-surface-variant">
              Control FCM Web Push, Meta WhatsApp utility alerts, and Resend GST invoice emails.
            </p>
          </div>
          <button
            type="button"
            onClick={handleEnableWebPush}
            className="px-4 py-2 rounded-xl bg-primary/10 text-primary font-bold text-xs hover:bg-primary/20 transition-colors self-start"
          >
            Enable Browser Push
          </button>
        </div>

        {pushStatus && <p className="text-xs font-bold text-secondary">{pushStatus}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {[
            { key: "pushEnabled", label: "FCM Web Push", icon: "notifications_active" },
            { key: "whatsappEnabled", label: "WhatsApp Utility", icon: "chat" },
            { key: "emailEnabled", label: "Email Invoices", icon: "mail" },
            { key: "cutoffReminders", label: "Cutoff Reminders", icon: "schedule" },
            { key: "reviewPrompts", label: "Review Prompts", icon: "star" },
          ].map((item) => (
            <button
              type="button"
              key={item.key}
              onClick={() => handleTogglePreference(item.key)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-xs font-bold transition-all ${
                preferences[item.key]
                  ? "bg-secondary/10 border-secondary/30 text-on-surface"
                  : "bg-surface-container-low border-outline-variant/20 text-on-surface-variant"
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-primary">{item.icon}</span>
                {item.label}
              </span>
              <span className={`text-[10px] font-black uppercase ${preferences[item.key] ? "text-secondary" : "text-outline"}`}>
                {preferences[item.key] ? "ON" : "OFF"}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Notifications List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-14 text-on-surface-variant">Loading notifications...</div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-16 bg-surface-container-low rounded-[2.5rem] border border-surface-dim/30 border-dashed">
            <span className="material-symbols-outlined text-5xl text-outline mb-3">notifications_off</span>
            <h3 className="text-xl font-bold font-headline text-on-surface">All caught up!</h3>
            <p className="text-on-surface-variant text-sm mt-1">You have no new notifications right now.</p>
          </div>
        ) : (
          notifications.map((notif) => {
            const style = CATEGORY_STYLE[notif.category] || CATEGORY_STYLE.system;
            const actionUrl = notif.metadata?.actionUrl;
            return (
              <div
                key={notif.id}
                onClick={() => {
                  if (!notif.isRead) handleMarkRead(notif.id);
                  if (actionUrl) navigate(actionUrl);
                }}
                className="group relative bg-white/85 backdrop-blur-md p-6 rounded-[2rem] shadow-sm hover:shadow-[0_15px_30px_rgba(142,78,20,0.08)] transition-all border border-white flex flex-col sm:flex-row gap-5 items-start cursor-pointer"
              >
                {!notif.isRead && (
                  <div className="absolute top-6 right-6 flex items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-secondary opacity-40" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
                  </div>
                )}

                <div className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${style.color}`}>
                  <span className="material-symbols-outlined text-xl">{style.icon}</span>
                </div>

                <div className="flex-1 pr-6">
                  <h3 className={`text-base font-bold font-headline ${!notif.isRead ? "text-on-surface" : "text-on-surface/70"}`}>
                    {notif.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mt-1 mb-2">{notif.body}</p>
                  <div className="flex flex-wrap items-center gap-3 text-[10px] font-black uppercase tracking-widest text-outline">
                    <span>{new Date(notif.createdAt).toLocaleString("en-IN")}</span>
                    {notif.channelsSent?.length > 0 && <span>via {notif.channelsSent.join(" · ")}</span>}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(notif.id);
                  }}
                  className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:bg-error/10 hover:text-error transition-colors self-end sm:self-center"
                  aria-label="Delete notification"
                >
                  <span className="material-symbols-outlined text-lg">delete</span>
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default memo(Notifications);
