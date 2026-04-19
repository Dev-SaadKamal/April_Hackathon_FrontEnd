import { useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getMessages, sendMessage } from '../services/messageService'
import { getRequestById } from '../services/requestService'
import AppLayout from '../components/layout/AppLayout'

export default function MessagingPage() {
  const { requestId } = useParams()
  const { user } = useAuth()
  const [messages, setMessages] = useState([])
  const [request, setRequest] = useState(null)
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchMessages, 5000)
    return () => clearInterval(interval)
  }, [requestId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const fetchData = async () => {
    try {
      const [messagesData, requestData] = await Promise.all([
        getMessages(requestId),
        getRequestById(requestId),
      ])
      setMessages(messagesData.data || [])
      setRequest(requestData.data)
    } catch (error) {
      console.error('Failed to fetch data', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async () => {
    try {
      const data = await getMessages(requestId)
      setMessages(data.data || [])
    } catch (error) {
      console.error('Failed to fetch messages', error)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSend = async (e) => {
    e.preventDefault()
    if (!newMessage.trim() || !requestId || !request || !user) return

    const receiverId = request.createdBy?._id === user._id
      ? request.helpers?.[0]?._id
      : request.createdBy?._id

    if (!receiverId) {
      alert('No receiver found')
      return
    }

    setSending(true)
    try {
      await sendMessage({ receiverId, requestId, text: newMessage })
      setNewMessage('')
      await fetchMessages()
    } catch (error) {
      console.error('Failed to send message', error)
    } finally {
      setSending(false)
    }
  }

  if (loading) return <AppLayout><div className="text-center py-12">Loading...</div></AppLayout>

  const otherParticipant = request?.createdBy?._id === user?._id
    ? request?.helpers?.[0]
    : request?.createdBy

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">INTERACTION / MESSAGING</h1>
        <p className="text-gray-600 mb-6">Keep support moving through direct communication.</p>
        <p className="text-sm text-gray-500 mb-6">Basic messaging gives helpers and requesters a clear follow-up path once a match happens.</p>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h2 className="font-semibold text-gray-900">CONVERSATION STREAM</h2>
            <p className="text-sm text-gray-500">Recent messages</p>
          </div>

          {/* Messages */}
          <div className="h-[400px] overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-gray-500 py-12">
                No messages yet. Start the conversation!
              </div>
            ) : (
              messages.map((message) => {
                const isOwn = message.sender?._id === user?._id
                return (
                  <div key={message._id}>
                    <p className="text-xs text-gray-500 mb-1">
                      {message.sender?.name} → {message.receiver?.name}
                    </p>
                    <div className={`p-3 rounded-lg ${isOwn ? 'bg-indigo-100 ml-12' : 'bg-gray-100 mr-12'}`}>
                      <p className="text-sm text-gray-800">{message.text}</p>
                    </div>
                  </div>
                )
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Send Message Section */}
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <h3 className="font-semibold text-gray-900 mb-3">SEND MESSAGE</h3>
            <p className="text-sm text-gray-500 mb-3">Start a conversation</p>

            <div className="mb-3">
              <p className="text-xs text-gray-500 mb-1">To</p>
              <p className="font-medium text-gray-900">{otherParticipant?.name || 'Unknown'}</p>
            </div>

            <form onSubmit={handleSend} className="space-y-3">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Share support details, ask for files, or suggest next steps."
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                disabled={sending}
              />
              <button
                type="submit"
                disabled={sending || !newMessage.trim()}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}