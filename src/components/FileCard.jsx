import { FileText, FileImage, File } from 'lucide-react'

export default function FileCard({ file }) {
  const getIcon = () => {
    if (file.mimeType?.includes('image')) return <FileImage className="w-8 h-8 text-purple-500" />
    if (file.mimeType?.includes('pdf')) return <FileText className="w-8 h-8 text-red-500" />
    return <File className="w-8 h-8 text-gray-500" />
  }

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer flex flex-col gap-3">
      <div className="flex items-center justify-between">
        {getIcon()}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-700 truncate" title={file.name}>{file.name}</p>
        <p className="text-xs text-gray-400 mt-1">{formatSize(file.size)}</p>
      </div>
    </div>
  )
}