import { useState } from 'react'
import { useRequests } from '../hooks/useRequests'
import RequestCard from '../components/ui/RequestCard'
import AppLayout from '../components/layout/AppLayout'

const categories = ['All categories', 'Programming', 'Design', 'Math', 'Science', 'Language', 'Career', 'Web Development']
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
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Browse help requests with filterable community context.</h1>
          <p className="text-gray-600 mt-2">Filter by category, urgency, skills, and location to surface the best matches.</p>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
          <p className="text-sm text-gray-500 mb-4">Refine the feed</p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={filters.category || 'All categories'}
                onChange={(e) => setFilters({ ...filters, category: e.target.value === 'All categories' ? undefined : e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Urgency</label>
              <select
                value={filters.urgency || 'All'}
                onChange={(e) => setFilters({ ...filters, urgency: e.target.value === 'All' ? undefined : e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                {urgencies.map(urg => <option key={urg} value={urg}>{urg.charAt(0).toUpperCase() + urg.slice(1)}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
              <input
                type="text"
                placeholder="e.g., React, Figma"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                placeholder="e.g., Karachi, Remote"
                value={filters.location || ''}
                onChange={(e) => setFilters({ ...filters, location: e.target.value || undefined })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          {(filters.category || filters.urgency || filters.location || filters.search) && (
            <div className="mt-4 text-right">
              <button onClick={clearFilters} className="text-sm text-indigo-600 hover:text-indigo-700">
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No requests found</h3>
            <p className="text-gray-600">Try adjusting your filters or create a new request</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map(request => <RequestCard key={request._id} request={request} />)}
          </div>
        )}
      </div>
    </AppLayout>
  )
}