import api from './api'

export const sendMessage = (data) => api.post('/messages', data).then(r => r.data)
export const getMessages = (requestId) => api.get(`/messages/${requestId}`).then(r => r.data)