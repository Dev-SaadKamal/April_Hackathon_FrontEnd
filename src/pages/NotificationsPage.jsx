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
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-1">Stay updated on requests, helpers, and trust signals</p>
          </div>
          {unreadCount > 0 && (
            <button onClick={handleMarkAllRead} className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              Mark all as read
            </button>
          )}
        </div>

        <div className="space-y-2">
          {notifications.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">You're all caught up!</h3>
              <p className="text-gray-600">No new notifications at the moment</p>
            </div>
          ) : (
            notifications.map(notification => (
              <div
                key={notification._id}
                className={`bg-white rounded-xl shadow-sm p-4 transition-all ${!notification.read ? 'border-l-4 border-indigo-600 bg-indigo-50/30' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{getIcon(notification.type)}</div>
                  <div className="flex-1">
                    <p className={`text-gray-900 ${!notification.read ? 'font-semibold' : ''}`}>
                      {notification.message}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{timeAgo(notification.createdAt)}</span>
                      {!notification.read && (
                        <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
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
    </AppLayout>
  )
}