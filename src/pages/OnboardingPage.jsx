import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { updateProfile } from '../services/userService'
import TagInput from '../components/ui/TagInput'
import { autoCategory, suggestTags } from '../utils/aiHelpers'

export default function OnboardingPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    location: '',
    skills: [],
    interests: []
  })

  const [aiSuggestions, setAiSuggestions] = useState({ canHelp: [], needHelp: [] })

  const updateSkills = (skills) => {
    setFormData({ ...formData, skills })
    const canHelp = skills.map(skill => autoCategory(skill)).filter((v, i, a) => a.indexOf(v) === i)
    const needHelp = ['Programming', 'Design', 'Math', 'Science', 'Language']
      .filter(cat => !canHelp.includes(cat))
    setAiSuggestions({ canHelp, needHelp })
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await updateProfile(user._id, formData)
      navigate('/dashboard')
    } catch (error) {
      console.error('Failed to update profile', error)
    } finally {
      setLoading(false)
    }
  }

  const progress = (step / 3) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Step {step} of 3</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold mb-2">Where are you based?</h2>
              <p className="text-gray-500 mb-6">Your location helps us find relevant requests near you</p>
              <input
                type="text"
                placeholder="e.g., Karachi, Lahore, Remote"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold mb-2">What are your skills?</h2>
              <p className="text-gray-500 mb-4">What can you help others with?</p>
              <TagInput tags={formData.skills} onChange={updateSkills} placeholder="Add a skill and press Enter..." />

              {aiSuggestions.canHelp.length > 0 && (
                <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
                  <p className="text-sm font-medium text-indigo-900 mb-2">
                    🤖 AI Suggestion: You can help with
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {aiSuggestions.canHelp.map(cat => (
                      <span key={cat} className="px-2 py-1 bg-indigo-200 text-indigo-800 rounded-md text-sm">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold mb-2">What are you interested in?</h2>
              <p className="text-gray-500 mb-4">What would you like to learn or get help with?</p>
              <TagInput tags={formData.interests} onChange={(interests) => setFormData({ ...formData, interests })}
                placeholder="Add an interest and press Enter..." />

              {aiSuggestions.needHelp.length > 0 && (
                <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm font-medium text-purple-900 mb-2">
                    🤖 AI Suggestion: You might need help with
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {aiSuggestions.needHelp.map(cat => (
                      <span key={cat} className="px-2 py-1 bg-purple-200 text-purple-800 rounded-md text-sm">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <button onClick={() => setStep(step - 1)} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                Back
              </button>
            )}
            {step < 3 ? (
              <button onClick={() => setStep(step + 1)} className="flex-1 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                Next
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={loading} className="flex-1 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50">
                {loading ? 'Setting up...' : 'Finish Setup 🚀'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}