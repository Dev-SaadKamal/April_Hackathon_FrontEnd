import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import AppLayout from '../components/layout/AppLayout'

export default function AdminPanel() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.role !== 'admin') return
    fetchData()
  }, [user])

  const fetchData = async () => {
    try {
      const [statsRes, requestsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/requests'),
      ])
      setStats(statsRes.data.data)
      setRequests(requestsRes.data.data)
    } catch (error) {
      console.error('Failed to fetch admin data', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteRequest = async (id) => {
    if (!confirm('Are you sure you want to delete this request?')) return
    try {
      await api.delete(`/admin/requests/${id}`)
      setRequests(requests.filter(r => r._id !== id))
    } catch (error) {
      console.error('Failed to delete request', error)
    }
  }

  if (user?.role !== 'admin') {
    return (
      <AppLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Access Denied</h2>
          <p className="text-gray-600 mt-2">Admin privileges required</p>
        </div>
      </AppLayout>
    )
  }

  if (loading) return <AppLayout><div className="text-center py-12">Loading...</div></AppLayout>

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600 mt-1">Manage the platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm p-6"><div className="text-2xl font-bold text-indigo-600">{stats?.totalUsers || 0}</div><p className="text-gray-600">Total Users</p></div>
          <div className="bg-white rounded-xl shadow-sm p-6"><div className="text-2xl font-bold text-indigo-600">{stats?.totalRequests || 0}</div><p className="text-gray-600">Total Requests</p></div>
          <div className="bg-white rounded-xl shadow-sm p-6"><div className="text-2xl font-bold text-green-600">{stats?.resolvedRequests || 0}</div><p className="text-gray-600">Resolved</p></div>
          <div className="bg-white rounded-xl shadow-sm p-6"><div className="text-2xl font-bold text-yellow-600">{stats?.openRequests || 0}</div><p className="text-gray-600">Open</p></div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <h2 className="text-lg font-semibold text-gray-900 p-6 border-b">All Requests</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created By</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {requests.map(request => (
                  <tr key={request._id}>
                    <td className="px-6 py-4 text-sm text-gray-900">{request.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{request.category}</td>
                    <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${request.status === 'solved' ? 'bg-green-100 text-green-700' : request.status === 'in-progress' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{request.status}</span></td>
                    <td className="px-6 py-4 text-sm text-gray-600">{request.createdBy?.name}</td>
                    <td className="px-6 py-4"><button onClick={() => handleDeleteRequest(request._id)} className="text-red-600 hover:text-red-700 text-sm">Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}