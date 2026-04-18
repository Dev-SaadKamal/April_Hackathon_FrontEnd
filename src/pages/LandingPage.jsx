import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Get Help. Give Help.
            <span className="text-indigo-600"> Grow Together.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join a community where students, mentors, and builders support each other.
            AI-powered matching for faster solutions.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/signup" className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium">
              Get Started
            </Link>
            <Link to="/explore" className="px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium">
              Explore Requests
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-600">1,200+</div>
            <div className="text-gray-600 mt-2">Active Helpers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-600">3,400+</div>
            <div className="text-gray-600 mt-2">Requests Resolved</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-600">98%</div>
            <div className="text-gray-600 mt-2">Satisfaction Rate</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold mb-2">Ask for Help</h3>
            <p className="text-gray-600">Create structured requests with AI-powered categorization</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-xl font-semibold mb-2">Offer Help</h3>
            <p className="text-gray-600">Share your skills and build trust score</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
            <p className="text-gray-600">Monitor your impact with trust scores and badges</p>
          </div>
        </div>
      </div>

      <footer className="bg-white border-t border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          © 2024 Helplytics AI. Empowering communities through AI.
        </div>
      </footer>
    </div>
  )
}