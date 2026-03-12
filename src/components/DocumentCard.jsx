import React from 'react'
import { FileText, FileUp, Download, Trash2, CheckCircle2, Circle } from 'lucide-react'

export const DocumentCard = ({ doc, onDownload, onDelete, onSync }) => {
  const getFileIcon = (name) => {
    const extension = name.split('.').pop().toLowerCase()
    if (['pdf'].includes(extension)) return '📄'
    if (['doc', 'docx'].includes(extension)) return '📝'
    if (['xls', 'xlsx'].includes(extension)) return '📊'
    if (['ppt', 'pptx'].includes(extension)) return '📊'
    if (['jpg', 'jpeg', 'png', 'gif'].includes(extension)) return '🖼️'
    return '📦'
  }

  const getCategoryColor = (category) => {
    const colors = {
      handouts: 'from-blue-500/20 to-blue-600/20',
      journals: 'from-purple-500/20 to-purple-600/20',
      projects: 'from-pink-500/20 to-pink-600/20'
    }
    return colors[category] || 'from-slate-500/20 to-slate-600/20'
  }

  const getCategoryBadgeColor = (category) => {
    const colors = {
      handouts: 'bg-blue-500/30 text-blue-200',
      journals: 'bg-purple-500/30 text-purple-200',
      projects: 'bg-pink-500/30 text-pink-200'
    }
    return colors[category] || 'bg-slate-500/30 text-slate-200'
  }

  return (
    <div className={`glass-bg-dark p-6 rounded-xl card-hover border border-slate-700/50 group relative bg-gradient-to-br ${getCategoryColor(doc.category)}`}>
      {/* Status indicator */}
      <div className="absolute top-3 right-3">
        {doc.synced ? (
          <CheckCircle2 className="w-5 h-5 text-green-400 glow-pulse" />
        ) : (
          <Circle className="w-5 h-5 text-yellow-400" />
        )}
      </div>

      {/* File icon and name */}
      <div className="flex items-start gap-3 mb-4">
        <span className="text-3xl">{getFileIcon(doc.name)}</span>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate hover:text-blue-300 transition-colors">
            {doc.name}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {new Date(doc.date).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Category badge */}
      <div className="mb-4">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryBadgeColor(doc.category)}`}>
          {doc.category.charAt(0).toUpperCase() + doc.category.slice(1)}
        </span>
      </div>

      {/* Description */}
      {doc.description && (
        <p className="text-sm text-slate-300 mb-4 line-clamp-2">
          {doc.description}
        </p>
      )}

      {/* File size */}
      <p className="text-xs text-slate-500 mb-4">
        {doc.size ? `${(doc.size / 1024 / 1024).toFixed(2)} MB` : 'Local file'}
      </p>

      {/* Action buttons */}
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {!doc.synced && (
          <button
            onClick={() => onSync?.(doc.id)}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500/20 hover:bg-blue-500/40 rounded-lg text-blue-300 hover:text-blue-200 transition-colors text-sm"
            title="Sync to Drive"
          >
            <FileUp size={16} />
            <span className="hidden sm:inline">Sync</span>
          </button>
        )}
        <button
          onClick={() => onDownload?.(doc.id)}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-500/20 hover:bg-green-500/40 rounded-lg text-green-300 hover:text-green-200 transition-colors text-sm"
          title="Download"
        >
          <Download size={16} />
          <span className="hidden sm:inline">Download</span>
        </button>
        <button
          onClick={() => onDelete?.(doc.id)}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-500/20 hover:bg-red-500/40 rounded-lg text-red-300 hover:text-red-200 transition-colors text-sm"
          title="Delete"
        >
          <Trash2 size={16} />
          <span className="hidden sm:inline">Delete</span>
        </button>
      </div>
    </div>
  )
}