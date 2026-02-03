import React, { useState } from 'react'
import { supabase } from '../supabaseClient'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [useMagicLink, setUseMagicLink] = useState(false) // Toggle state
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('') // For success/error messages
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    if (useMagicLink) {
      // MAGIC LINK FLOW
      const { error } = await supabase.auth.signInWithOtp({ email })
      if (error) setMessage(`Error: ${error.message}`)
      else setMessage('Magic link sent! Check your email.')
    } else {
      // PASSWORD FLOW
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setMessage(`Error: ${error.message}`)
      else navigate('/')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">
          {useMagicLink ? 'Login via Magic Link' : 'Login'}
        </h2>
        
        {message && (
          <div className={`p-3 rounded mb-4 text-sm ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full p-2 border rounded-md"
              required 
            />
          </div>

          {/* Hide Password Input if using Magic Link */}
          {!useMagicLink && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full p-2 border rounded-md"
                required 
              />
              <div className="text-right mt-1">
                <Link to="/forgot-password" class="text-xs text-blue-600 hover:underline">Forgot password?</Link>
              </div>
            </div>
          )}

          <button 
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Processing...' : (useMagicLink ? 'Send Magic Link' : 'Sign In')}
          </button>
        </form>

        {/* Toggle between modes */}
        <div className="mt-4 text-center">
          <button 
            type="button"
            onClick={() => {
                setUseMagicLink(!useMagicLink)
                setMessage('')
            }}
            className="text-sm text-gray-500 hover:text-gray-800 underline"
          >
            {useMagicLink ? 'Use Password instead' : 'Use Magic Link instead'}
          </button>
        </div>

        <div className="mt-6 border-t pt-4 text-center text-sm">
          Don't have an account? <Link to="/signup" className="text-blue-600 hover:underline">Sign Up</Link>
        </div>
      </div>
    </div>
  )
}