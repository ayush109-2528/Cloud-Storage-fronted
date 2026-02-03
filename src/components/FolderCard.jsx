import { Folder } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FolderCard({ folder }) {
  return (
    <Link 
      to={`/folder/${folder.id}`}
      className="p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 cursor-pointer transition-colors flex flex-col gap-2"
    >
      <div className="flex items-center justify-between">
        <Folder className="w-8 h-8 text-blue-500 fill-blue-500" />
      </div>
      <p className="text-sm font-medium text-gray-700 truncate">{folder.name}</p>
    </Link>
  )
}