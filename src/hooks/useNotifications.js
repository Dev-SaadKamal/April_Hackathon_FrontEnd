import { useState, useEffect } from 'react'
import { getNotifications } from '../services/notificationService'

export function useNotifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getNotifications()
      .then(data => setNotifications(data.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return {
    notifications,
    setNotifications,
    loading,
    unreadCount: notifications.filter(n => !n.read).length
  }
}