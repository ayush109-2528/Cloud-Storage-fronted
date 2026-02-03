import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'

// Private Route Wrapper
function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Main Dashboard */}
          <Route path="/" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />

          {/* Folder View */}
          <Route path="/folder/:folderId" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />

          {/* --- FIX: Add these Missing Routes --- */}
          <Route path="/starred" element={
            <PrivateRoute>
              {/* You can create a dedicated Starred page later. Reusing Dashboard for now. */}
              <Dashboard /> 
            </PrivateRoute>
          } />
          
          <Route path="/trash" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />

        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App