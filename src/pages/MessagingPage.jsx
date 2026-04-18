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
      setMessages(messagesData.data)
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
      setMessages(data.data)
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

    const receiverId = request.createdBy._id === user._id
      ? request.helpers[0]?._id
      : request.createdBy._id

    if (!receiverId) return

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
  if (!request) return <AppLayout><div>Request not found</div></AppLayout>

  const otherParticipant = request.createdBy._id === user?._id
    ? request.helpers[0]
    : request.createdBy

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-120px)]">
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-semibold">
              {otherParticipant?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">{otherParticipant?.name}</h2>
              <p className="text-sm text-gray-600">Re: {request.title}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-white rounded-xl shadow-sm p-4 mb-4">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-500">
              No messages yet. Say hello! 👋
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => {
                const isOwn = message.sender?._id === user?._id
                return (
                  <div key={message._id} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] ${isOwn ? 'items-end' : 'items-start'}`}>
                      <p className="text-xs text-gray-500 mb-1">
                        {isOwn ? 'You' : message.sender?.name} • {new Date(message.createdAt).toLocaleTimeString()}
                      </p>
                      <div className={`rounded-lg p-3 ${isOwn ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              disabled={sending}
            />
            <button type="submit" disabled={sending || !newMessage.trim()} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50">
              Send
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}