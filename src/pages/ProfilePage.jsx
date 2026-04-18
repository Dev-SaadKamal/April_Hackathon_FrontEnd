import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getProfile, updateProfile } from '../services/userService'
import TrustScoreBadge from '../components/ui/TrustScoreBadge'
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
      setEditData({ skills: data.data.skills, interests: data.data.interests, location: data.data.location })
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
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-4xl font-bold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs capitalize">
                  {user.role?.replace('-', ' ')}
                </span>
              </div>
              <p className="text-gray-600 mb-2">{user.location || 'Location not set'}</p>
              <p className="text-sm text-gray-500">Member since {formatDate(user.createdAt)}</p>
            </div>
            {isOwnProfile && !isEditing && (
              <button onClick={() => setIsEditing(true)} className="px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50">
                Edit Profile
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="text-5xl font-bold text-indigo-600 mb-2">{user.trustScore}%</div>
            <p className="text-gray-600">Trust Score</p>
            <div className="mt-2"><TrustScoreBadge score={user.trustScore} /></div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">{user.helpCount}</div>
                <p className="text-sm text-gray-600">Contributions</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{user.badges?.length || 0}</div>
                <p className="text-sm text-gray-600">Badges Earned</p>
              </div>
            </div>
          </div>
        </div>

        {!isEditing ? (
          <>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {user.skills?.length > 0 ? user.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">{skill}</span>
                )) : <p className="text-gray-500">No skills added yet</p>}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Interests</h2>
              <div className="flex flex-wrap gap-2">
                {user.interests?.length > 0 ? user.interests.map(interest => (
                  <span key={interest} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">{interest}</span>
                )) : <p className="text-gray-500">No interests added yet</p>}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Badges</h2>
              <div className="flex flex-wrap gap-2">
                {user.badges?.length > 0 ? user.badges.map(badge => (
                  <span key={badge} className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">🏆 {badge}</span>
                )) : <p className="text-gray-500">No badges earned yet. Start helping to earn badges!</p>}
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Edit Profile</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input type="text" value={editData.location} onChange={(e) => setEditData({ ...editData, location: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
              <TagInput tags={editData.skills} onChange={(skills) => setEditData({ ...editData, skills })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Interests</label>
              <TagInput tags={editData.interests} onChange={(interests) => setEditData({ ...editData, interests })} />
            </div>
            <div className="flex gap-3">
              <button onClick={handleUpdate} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save Changes</button>
              <button onClick={() => setIsEditing(false)} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">Cancel</button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}