import { memo, useState } from "react";

const mockNotifications = [
  {
    id: 1,
    type: "match",
    title: "New Match Found!",
    message: "A new home kitchen 'Spice Route' just opened near you, matching your dietary preferences perfectly.",
    time: "2 mins ago",
    unread: true,
    icon: "restaurant",
    color: "bg-primary text-white",
  },
  {
    id: 2,
    type: "delivery",
    title: "Tiffin is on the way",
    message: "Your lunch box from 'Asha Aunty's Kitchen' has been picked up and will arrive by 1:00 PM.",
    time: "1 hour ago",
    unread: true,
    icon: "local_shipping",
    color: "bg-secondary text-white",
  },
  {
    id: 3,
    type: "promo",
    title: "Weekend Special Menu",
    message: "Check out the exclusive weekend thali special from your favorite providers. Order before Friday!",
    time: "Yesterday",
    unread: false,
    icon: "celebration",
    color: "bg-primary-container text-on-primary-container",
  },
  {
    id: 4,
    type: "system",
    title: "Payment Successful",
    message: "Your weekly subscription of ₹1200 has been successfully processed.",
    time: "3 days ago",
    unread: false,
    icon: "check_circle",
    color: "bg-surface-container-high text-on-surface",
  },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, unread: false })));
  };

  const removeNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-[fade-in_0.5s_ease-out]">
      {/* Editorial Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface font-headline tracking-tight mb-2">
            Your <span className="italic font-serif text-secondary">Updates</span>
          </h1>
          <p className="text-on-surface-variant font-body">Stay in the loop with your matches and deliveries.</p>
        </div>
        <button
          onClick={markAllRead}
          className="text-sm font-bold text-primary hover:text-primary-container transition-colors font-label uppercase tracking-widest flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">done_all</span>
          Mark all as read
        </button>
      </header>

      {/* Warm Stacking Cards */}
      <div className="relative space-y-4">
        {notifications.length === 0 ? (
          <div className="text-center py-20 bg-surface-container-low rounded-[3rem] border border-surface-dim/30 border-dashed">
            <span className="material-symbols-outlined text-5xl text-outline mb-4">notifications_off</span>
            <h3 className="text-xl font-bold font-headline text-on-surface">All caught up!</h3>
            <p className="text-on-surface-variant mt-2">You have no new notifications.</p>
          </div>
        ) : (
          notifications.map((notif, index) => (
            <div
              key={notif.id}
              className={`group relative bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-[2rem] shadow-sm hover:shadow-[0_15px_30px_rgba(142,78,20,0.08)] transition-all duration-500 border border-white flex flex-col sm:flex-row gap-6 items-start hover:-translate-y-1`}
              style={{ zIndex: notifications.length - index }}
            >
              {/* Unread Indicator Pulse */}
              {notif.unread && (
                <div className="absolute top-8 right-8 flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-secondary opacity-40"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                </div>
              )}

              {/* Icon */}
              <div className={`shrink-0 w-14 h-14 rounded-[1.2rem] flex items-center justify-center shadow-inner ${notif.color}`}>
                <span className="material-symbols-outlined text-2xl font-light">{notif.icon}</span>
              </div>

              {/* Content */}
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className={`text-lg font-bold font-headline ${notif.unread ? "text-on-surface" : "text-on-surface/70"}`}>{notif.title}</h3>
                </div>
                <p className="text-on-surface-variant font-body leading-relaxed mb-3">{notif.message}</p>
                <span className="text-[10px] font-black uppercase tracking-widest text-outline font-label">{notif.time}</span>
              </div>

              {/* Action Buttons */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-6 right-6 sm:relative sm:bottom-auto sm:right-auto sm:self-center">
                <button
                  onClick={() => removeNotification(notif.id)}
                  className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:bg-error/10 hover:text-error transition-colors"
                  aria-label="Delete notification"
                >
                  <span className="material-symbols-outlined text-xl">delete</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default memo(Notifications);
