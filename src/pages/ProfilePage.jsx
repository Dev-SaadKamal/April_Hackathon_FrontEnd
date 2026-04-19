import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getProfile, updateProfile } from '../services/userService'
import TagInput from '../components/ui/TagInput'
import AppLayout from '../components/layout/AppLayout'

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function ProfilePage() {
  const { id } = useParams()
  const { user: currentUser } = useAuth()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({ skills: [], interests: [], location: '' })

  useEffect(() => {
    fetchProfile()
  }, [id])

  const fetchProfile = async () => {
    try {
      const data = await getProfile(id)
      setUser(data.data)
      setEditData({
        skills: data.data.skills || [],
        interests: data.data.interests || [],
        location: data.data.location || ''
      })
    } catch (error) {
      console.error('Failed to fetch profile', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async () => {
    try {
      const updated = await updateProfile(id, editData)
      setUser(updated.data)
      setIsEditing(false)
    } catch (error) {
      console.error('Failed to update profile', error)
    }
  }

  const isOwnProfile = currentUser?._id === id

  if (loading) return <AppLayout><div className="text-center py-12">Loading...</div></AppLayout>
  if (!user) return <AppLayout><div>User not found</div></AppLayout>

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-3xl font-bold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs capitalize">
                  {user.role?.replace('-', ' ')} • {user.location || 'Location not set'}
                </span>
              </div>
              {isOwnProfile && !isEditing && (
                <button onClick={() => setIsEditing(true)} className="text-sm text-indigo-600 hover:text-indigo-700">
                  Edit Profile →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Public Profile Section */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">PUBLIC PROFILE</h2>

          {/* Skills and Reputation */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Skills and reputation</h3>
            <div className="flex gap-6 mb-4">
              <div>
                <p className="text-2xl font-bold text-indigo-600">{user.trustScore || 0}%</p>
                <p className="text-xs text-gray-500">Trust score</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{user.helpCount || 0}</p>
                <p className="text-xs text-gray-500">Contributions</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Skills</p>
              <div className="flex flex-wrap gap-2">
                {user.skills?.length > 0 ? user.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">{skill}</span>
                )) : <p className="text-sm text-gray-500">No skills added yet</p>}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Badges</p>
              <div className="flex flex-wrap gap-2">
                {user.badges?.length > 0 ? user.badges.map(badge => (
                  <span key={badge} className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">🏆 {badge}</span>
                )) : <p className="text-sm text-gray-500">No badges yet</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Edit Profile Section */}
        {isEditing && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">EDIT PROFILE</h2>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Update your identity</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  value={editData.location}
                  onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Karachi, Pakistan"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
                <TagInput
                  tags={editData.skills}
                  onChange={(skills) => setEditData({ ...editData, skills })}
                  placeholder="Add skills like React, Figma..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interests</label>
                <TagInput
                  tags={editData.interests}
                  onChange={(interests) => setEditData({ ...editData, interests })}
                  placeholder="Add interests like Hackathons, UI/UX..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button onClick={handleUpdate} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                  Save profile
                </button>
                <button onClick={() => setIsEditing(false)} className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}