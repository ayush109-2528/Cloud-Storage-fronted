import React, { useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useFolder } from '../hooks/useFolder'
import { api } from '../services/api'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import FolderCard from '../components/FolderCard'
import FileCard from '../components/FileCard'
import { ChevronRight, Plus, Upload } from 'lucide-react'

export default function Dashboard() {
  const { folderId } = useParams()
  // rename 'childFolders' to 'folders' and 'childFiles' to 'files' for brevity
  const { folder, childFolders, childFiles, path, loading, dispatch, ACTIONS } = useFolder(folderId)
  
  // Ref for the hidden file input
  const fileInputRef = useRef(null)

  // 1. Handle Create Folder
  const handleCreateFolder = async () => {
    const name = prompt("Enter folder name:")
    if (!name) return

    try {
      await api.createFolder(folderId, name)
      // Force reload of folder contents
      // We can do this by triggering the useEffect in useFolder again, 
      // or manually fetching. For MVP, reloading the page or refetching is easiest.
      window.location.reload() 
    } catch (error) {
      alert("Failed to create folder")
    }
  }

  // 2. Handle File Upload
  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    try {
      // Show some loading state if you want here
      await api.uploadFile(folderId, file)
      window.location.reload()
    } catch (error) {
      console.error(error)
      alert("Failed to upload file")
    }
  }

  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-auto p-6">
            {/* Breadcrumbs */}
            <nav className="flex items-center text-sm text-gray-500 mb-6">
                {path.map((item, index) => (
                    <div key={item.id || 'root'} className="flex items-center">
                        {index > 0 && <ChevronRight className="w-4 h-4 mx-2" />}
                        <Link 
                            to={item.id ? `/folder/${item.id}` : '/'}
                            className={`hover:text-blue-600 ${index === path.length - 1 ? 'font-semibold text-gray-900' : ''}`}
                        >
                            {item.name}
                        </Link>
                    </div>
                ))}
            </nav>

            {/* Actions Bar */}
            <div className="mb-6 flex gap-3">
                <button 
                  onClick={handleCreateFolder}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
                >
                    <Plus className="w-4 h-4" />
                    New Folder
                </button>
                
                <button 
                  onClick={() => fileInputRef.current.click()}
                  className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors shadow-sm"
                >
                    <Upload className="w-4 h-4" />
                    Upload File
                </button>
                {/* Hidden Input */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
            </div>

            {loading && <div className="text-gray-400">Loading contents...</div>}

            {!loading && (
                <>
                    {/* Folders Grid */}
                    {childFolders.length > 0 && (
                        <div className="mb-8">
                            <h2 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Folders</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {childFolders.map(child => (
                                    <FolderCard key={child.id} folder={child} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Files Grid */}
                    {childFiles.length > 0 && (
                        <div>
                            <h2 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Files</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {childFiles.map(child => (
                                    <FileCard key={child.id} file={child} />
                                ))}
                            </div>
                        </div>
                    )}

                    {childFolders.length === 0 && childFiles.length === 0 && (
                        <div className="text-center py-20 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            <p className="text-gray-500 font-medium">This folder is empty</p>
                            <p className="text-gray-400 text-sm mt-1">Upload files or create a folder to get started</p>
                        </div>
                    )}
                </>
            )}
        </main>
      </div>
    </div>
  )
}