import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createRequest } from '../services/requestService'
import { autoCategory, detectUrgency, suggestTags } from '../utils/aiHelpers'
import TagInput from '../components/ui/TagInput'
import AppLayout from '../components/layout/AppLayout'

export default function CreateRequest() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: [],
    category: 'Other',
    urgency: 'low',
  })

  const [aiSuggestions, setAiSuggestions] = useState({ category: '', urgency: '', tags: [] })

  const handleTitleChange = (title) => {
    setFormData({ ...formData, title })
    setAiSuggestions({ ...aiSuggestions, category: autoCategory(title) })
  }

  const handleDescriptionChange = (description) => {
    setFormData({ ...formData, description })
    setAiSuggestions({
      ...aiSuggestions,
      urgency: detectUrgency(description),
      tags: suggestTags(description),
    })
  }

  const applySuggestions = () => {
    setFormData({
      ...formData,
      category: aiSuggestions.category || 'Other',
      urgency: aiSuggestions.urgency || 'low',
      tags: [...new Set([...formData.tags, ...aiSuggestions.tags])],
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const newRequest = await createRequest(formData)
      navigate(`/requests/${newRequest.data._id}`)
    } catch (error) {
      console.error('Failed to create request', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">CREATE REQUEST</h1>
        <p className="text-gray-600 mb-6">Turn a rough problem into a clear help request.</p>
        <p className="text-sm text-gray-500 mb-6">Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Need review on my JavaScript quiz app before submission"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={5}
                  value={formData.description}
                  onChange={(e) => handleDescriptionChange(e.target.value)}
                  placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <TagInput
                  tags={formData.tags}
                  onChange={(tags) => setFormData({ ...formData, tags })}
                  placeholder="JavaScript, Debugging, Review"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option>Web Development</option>
                  <option>Programming</option>
                  <option>Design</option>
                  <option>Math</option>
                  <option>Science</option>
                  <option>Language</option>
                  <option>Career</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Urgency</label>
                <div className="flex gap-3">
                  {['low', 'medium', 'high'].map(urg => (
                    <button
                      key={urg}
                      type="button"
                      onClick={() => setFormData({ ...formData, urgency: urg })}
                      className={`flex-1 py-2 rounded-lg capitalize font-medium ${formData.urgency === urg
                          ? urg === 'high' ? 'bg-red-600 text-white'
                            : urg === 'medium' ? 'bg-yellow-600 text-white'
                              : 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                      {urg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" disabled={loading} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium disabled:opacity-50">
                  {loading ? 'Publishing...' : 'Publish request'}
                </button>
              </div>
            </form>
          </div>

          {/* AI Assistant Panel */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl shadow-sm p-6 sticky top-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🤖</span>
                <h3 className="font-semibold text-gray-900">AI ASSISTANT</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">Smart request guidance</p>

              <div className="space-y-3">
                {aiSuggestions.category && (
                  <div className="text-sm">
                    <span className="text-gray-600">Suggested category:</span>
                    <span className="ml-2 font-medium text-indigo-700">{aiSuggestions.category}</span>
                  </div>
                )}

                {aiSuggestions.urgency && (
                  <div className="text-sm">
                    <span className="text-gray-600">Detected urgency:</span>
                    <span className="ml-2 font-medium capitalize text-indigo-700">{aiSuggestions.urgency}</span>
                  </div>
                )}

                <div className="text-sm">
                  <span className="text-gray-600">Suggested tags:</span>
                  <span className="ml-2 text-indigo-700">
                    {aiSuggestions.tags.length > 0 ? aiSuggestions.tags.join(', ') : 'Add more detail for smarter tags'}
                  </span>
                </div>

                <div className="text-sm text-gray-600">
                  Rewrite suggestion: Start describing the challenge to generate a stronger version.
                </div>

                <button
                  onClick={applySuggestions}
                  className="w-full mt-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium"
                >
                  Apply AI suggestions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}