import React from 'react'
import { Search, LogOut } from 'lucide-react' // <--- ADD LogOut HERE
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { user, signOut } = useAuth()

  return (
    <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-white">
      {/* Search Bar */}
      <div className="flex-1 max-w-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search files..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-4 ml-4">
        <span className="text-sm font-medium text-gray-700">{user?.email}</span>
        <button 
          onClick={signOut}
          className="p-2 hover:bg-gray-100 rounded-full text-gray-600"
          title="Sign Out"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}