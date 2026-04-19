import { useNotifications } from '../hooks/useNotifications'
import { markAllRead } from '../services/notificationService'
import AppLayout from '../components/layout/AppLayout'

function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  if (mins < 1440) return `${Math.floor(mins / 60)}h ago`
  return `${Math.floor(mins / 1440)}d ago`
}

function getIcon(type) {
  const icons = {
    'new-request': '📢',
    'helper-joined': '🤝',
    'request-solved': '✅',
    'message': '💬'
  }
  return icons[type] || '🔔'
}

export default function NotificationsPage() {
  const { notifications, setNotifications, loading, unreadCount } = useNotifications()

  const handleMarkAllRead = async () => {
    try {
      await markAllRead()
      setNotifications(notifications.map(n => ({ ...n, read: true })))
    } catch (error) {
      console.error('Failed to mark all as read', error)
    }
  }

  if (loading) return <AppLayout><div className="text-center py-12">Loading...</div></AppLayout>

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Stay updated on requests, helpers, and trust signals.</h1>
          </div>
          {unreadCount > 0 && (
            <button onClick={handleMarkAllRead} className="text-sm text-indigo-600 hover:text-indigo-700">
              Mark all as read
            </button>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h2 className="font-semibold text-gray-900">LIVE UPDATES</h2>
            <p className="text-sm text-gray-500">Notification feed</p>
          </div>

          <div className="divide-y divide-gray-100">
            {notifications.length === 0 ? (
              <div className="p-12 text-center">
                <div className="text-4xl mb-2">✅</div>
                <p className="text-gray-500">No notifications yet</p>
              </div>
            ) : (
              notifications.map(notification => (
                <div key={notification._id} className={`p-4 ${!notification.read ? 'bg-indigo-50 border-l-4 border-indigo-500' : ''}`}>
                  <div className="flex items-start gap-3">
                    <div className="text-xl">{getIcon(notification.type)}</div>
                    <div className="flex-1">
                      <p className={`text-sm ${!notification.read ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-400">{timeAgo(notification.createdAt)}</span>
                        {!notification.read && (
                          <span className="text-xs text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">
                            Unread
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}