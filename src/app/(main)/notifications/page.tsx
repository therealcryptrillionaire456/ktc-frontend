export default function NotificationsPage() {
  const notifications = [
    { id: '1', type: 'like', user: 'sarah_saves', action: 'liked your post', time: '2m ago', avatar: 'S' },
    { id: '2', type: 'follow', user: 'crypto_carl', action: 'started following you', time: '15m ago', avatar: 'C' },
    { id: '3', type: 'invest', user: 'System', action: 'Invested $2.47 into SOL', time: '1h ago', avatar: 'K' },
    { id: '4', type: 'comment', user: 'frugal_fan', action: 'commented: "Great find!"', time: '3h ago', avatar: 'F' },
  ];

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold p-4">Notifications</h1>
      <div className="divide-y divide-gray-100">
        {notifications.map((notif) => (
          <div key={notif.id} className="p-4 bg-white flex items-start gap-3 hover:bg-gray-50 transition-colors">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-coral to-yellow flex items-center justify-center text-white font-semibold text-sm">
              {notif.avatar}
            </div>
            <div className="flex-1">
              <p className="text-sm">
                <span className="font-semibold">{notif.user}</span>{' '}
                <span className="text-dark/70">{notif.action}</span>
              </p>
              <p className="text-xs text-dark/40 mt-0.5">{notif.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}