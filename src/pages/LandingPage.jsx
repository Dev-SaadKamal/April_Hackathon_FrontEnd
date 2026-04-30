import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      {/* Simple Nav */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <Link to="/" className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
           Helplytics AI
        </Link>
        <div className="flex gap-3">
          <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">Login</Link>
          <Link to="/signup" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
            Sign Up
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Find help faster.<br />Become help that matters.
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Helplytics AI is a community-powered support network for students, mentors, creators, and builders.
            Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-600">384+</div>
            <div className="text-gray-600 mt-1">MEMBERS</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-600">72+</div>
            <div className="text-gray-600 mt-1">REQUESTS</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-600">69+</div>
            <div className="text-gray-600 mt-1">SOLVED</div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="text-3xl mb-3">🤖</div>
            <h3 className="font-semibold text-gray-900 mb-2">AI request intelligence</h3>
            <p className="text-sm text-gray-600">Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="font-semibold text-gray-900 mb-2">Community trust graph</h3>
            <p className="text-sm text-gray-600">Badges, helper rankings, trust score boosts, and visible contribution history.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-gray-900 mb-2">100%</h3>
            <p className="text-sm text-gray-600">Top trust score currently active across the sample mentor network.</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="text-center">
          <Link to="/signup" className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 mr-4">
            Try onboarding AI
          </Link>
          <Link to="/explore" className="inline-block px-8 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50">
            View full feed
          </Link>
        </div>
      </div>
    </div>
  )
}
