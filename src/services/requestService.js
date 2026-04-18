import api from './api'

export const getRequests = (filters) => api.get('/requests', { params: filters }).then(r => r.data)
export const getRequestById = (id) => api.get(`/requests/${id}`).then(r => r.data)
export const createRequest = (data) => api.post('/requests', data).then(r => r.data)
export const offerHelp = (id) => api.put(`/requests/${id}/help`).then(r => r.data)
export const markSolved = (id) => api.put(`/requests/${id}/solve`).then(r => r.data)