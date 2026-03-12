import React, { useState, useEffect } from 'react'
import { Search, Plus, Loader } from 'lucide-react'
import { useDrive } from '../context/DriveContext'
import { DocumentCard } from './DocumentCard'

export const Dashboard = ({ onOpenPicker }) => {
  const {
    filteredDocuments,
    activeCategory,
    searchQuery,
    isLoading,
    categories,
    handleCategoryChange,
    handleSearch,
    removeDocument,
    syncDocument,
    updateDocuments
  } = useDrive()

  const [localSearchQuery, setLocalSearchQuery] = useState('')

  const handleSearchChange = (e) => {
    const query = e.target.value
    setLocalSearchQuery(query)
    handleSearch(query)
  }

  const handleDownload = (docId) => {
    const doc = filteredDocuments.find(d => d.id === docId)
    if (doc) {
      console.log('Downloading:', doc.name)
      if (doc.url) {
        const a = document.createElement('a')
        a.href = doc.url
        a.download = doc.name
        a.click()
      }
    }
  }

  const handleSync = (docId) => {
    syncDocument(docId)
    console.log('Syncing document:', docId)
  }

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Welcome section */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Dashboard</h1>
          <p className="text-slate-400">Manage your academic documents with ease</p>
        </div>

        {/* Search and filters */}
        <div className="glass-bg rounded-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Search bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search documents..."
                value={localSearchQuery}
                onChange={handleSearchChange}
                className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Upload button */}
            <button
              onClick={onOpenPicker}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <Plus size={20} />
              <span>Upload</span>
            </button>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {Object.entries(categories).map(([key, label]) => (
              <button
                key={key}
                onClick={() => handleCategoryChange(key)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeCategory === key
                    ? 'bg-blue-500/30 text-blue-200 border border-blue-400/50'
                    : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 border border-slate-600/50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Documents grid */}
        <div>
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader className="w-8 h-8 animate-spin text-blue-400" />
            </div>
          ) : filteredDocuments.length === 0 ? (
            <div className="glass-bg-dark rounded-xl p-16 text-center">
              <h3 className="text-lg font-semibold mb-2">No documents found</h3>
              <p className="text-slate-400 mb-6">
                {searchQuery
                  ? 'Try adjusting your search query'
                  : 'Start by uploading a document'}
              </p>
              <button
                onClick={onOpenPicker}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors"
              >
                <Plus size={20} />
                Upload Document
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDocuments.map(doc => (
                <DocumentCard
                  key={doc.id}
                  doc={doc}
                  onDownload={handleDownload}
                  onDelete={() => removeDocument(doc.id)}
                  onSync={() => handleSync(doc.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}