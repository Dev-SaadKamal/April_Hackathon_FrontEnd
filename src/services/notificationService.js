import api from './api'

export const getNotifications = () => api.get('/notifications').then(r => r.data)
export const markAllRead = () => api.put('/notifications/read-all')
export const markOneRead = (id) => api.put(`/notifications/${id}/read`)