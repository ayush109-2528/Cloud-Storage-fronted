import { HardDrive, Star, Trash2, Cloud } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-screen p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-8 px-2">
        <Cloud className="w-8 h-8 text-blue-600" />
        <span className="text-xl font-bold text-gray-700">CloudStore</span>
      </div>

      <nav className="space-y-1">
        <Link to="/" className="flex items-center gap-3 px-3 py-2 text-gray-700 bg-gray-200 rounded-md">
          <HardDrive className="w-5 h-5" />
          My Cloud
        </Link>
        <Link to="/starred" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-md">
          <Star className="w-5 h-5" />
          Starred
        </Link>
        <Link to="/trash" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-md">
          <Trash2 className="w-5 h-5" />
          Trash
        </Link>
      </nav>

      <div className="mt-auto">
        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '45%' }}></div>
        </div>
        <p className="text-xs text-gray-500 mt-2">4.5 GB of 10 GB used</p>
      </div>
    </div>
  )
}