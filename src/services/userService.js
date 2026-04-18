import api from './api'

export const getProfile = (id) => api.get(`/users/${id}`).then(r => r.data)
export const updateProfile = (id, data) => api.put(`/users/${id}`, data).then(r => r.data)
export const getLeaderboard = () => api.get('/users/leaderboard').then(r => r.data)