import { useState } from 'react'
import { useRequests } from '../hooks/useRequests'
import RequestCard from '../components/ui/RequestCard'
import AppLayout from '../components/layout/AppLayout'

const categories = ['All', 'Programming', 'Design', 'Math', 'Science', 'Language', 'Other']
const urgencies = ['All', 'low', 'medium', 'high']

export default function ExploreFeed() {
  const [filters, setFilters] = useState({})
  const [searchTerm, setSearchTerm] = useState('')
  const { requests, loading } = useRequests(filters)

  const handleSearch = () => {
    setFilters({ ...filters, search: searchTerm })
  }

  const clearFilters = () => {
    setFilters({})
    setSearchTerm('')
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Explore Help Requests</h1>
          <p className="text-gray-600 mt-1">Find requests where you can make a difference</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
            <button onClick={handleSearch} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              Search
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              value={filters.category || 'All'}
              onChange={(e) => setFilters({ ...filters, category: e.target.value === 'All' ? undefined : e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>

            <select
              value={filters.urgency || 'All'}
              onChange={(e) => setFilters({ ...filters, urgency: e.target.value === 'All' ? undefined : e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            >
              {urgencies.map(urg => <option key={urg} value={urg}>{urg.charAt(0).toUpperCase() + urg.slice(1)}</option>)}
            </select>

            <input
              type="text"
              placeholder="Location"
              value={filters.location || ''}
              onChange={(e) => setFilters({ ...filters, location: e.target.value || undefined })}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          {(filters.category || filters.urgency || filters.location || filters.search) && (
            <div className="text-right">
              <button onClick={clearFilters} className="text-sm text-indigo-600 hover:text-indigo-700">
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No requests found</h3>
            <p className="text-gray-600">Try adjusting your filters or create a new request</p>
            <button onClick={clearFilters} className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-600">Found {requests.length} request{requests.length !== 1 ? 's' : ''}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {requests.map(request => <RequestCard key={request._id} request={request} />)}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  )
}