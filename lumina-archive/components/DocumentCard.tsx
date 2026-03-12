'use client'

import React from 'react'
import { Download, ExternalLink, Zap, Clock } from 'lucide-react'
import { DriveFile } from '@/hooks/useGoogleDrive'

interface DocumentCardProps {
  file: DriveFile
  onDownload: (fileId: string, fileName: string) => void
  onOpen: (url: string) => void
}

const getMimeTypeIcon = (mimeType: string): string => {
  if (mimeType.includes('pdf')) return '📄'
  if (mimeType.includes('sheet')) return '📊'
  if (mimeType.includes('presentation')) return '🎯'
  if (mimeType.includes('document')) return '📝'
  if (mimeType.includes('image')) return '🖼️'
  if (mimeType.includes('video')) return '🎬'
  if (mimeType.includes('audio')) return '🎵'
  return '📁'
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const formatFileSize = (sizeInBytes?: string): string => {
  if (!sizeInBytes) return 'N/A'
  const size = parseInt(sizeInBytes)
  if (size < 1024) return `${size}B`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)}KB`
  return `${(size / (1024 * 1024)).toFixed(1)}MB`
}

export default function DocumentCard({
  file,
  onDownload,
  onOpen,
}: DocumentCardProps) {
  const isSyncing = file.syncStatus === 'syncing'
  const isSynced = file.syncStatus === 'synced'

  return (
    <div className="group glass glass-hover rounded-xl p-5 transition-all duration-300 hover:shadow-glow cursor-pointer transform hover:scale-105">
      {/* Header with icon and sync status */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <span className="text-3xl mt-1">{getMimeTypeIcon(file.mimeType)}</span>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-white truncate group-hover:text-accent-blue transition-colors">
              {file.name}
            </h3>
            <p className="text-xs text-gray-400 mt-1">{formatFileSize(file.size)}</p>
          </div>
        </div>

        {/* Sync indicator */}
        <div className="flex items-center gap-1 ml-2">
          {isSyncing && (
            <div className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-yellow-400 animate-pulse-sync" />
              <span className="text-xs text-yellow-400 font-semibold">Syncing</span>
            </div>
          )}
          {isSynced && (
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          )}
        </div>
      </div>

      {/* Time and category */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Clock className="w-3 h-3" />
          {formatDate(file.modifiedTime)}
        </div>
        {file.category && (
          <span className="text-xs px-2 py-1 rounded bg-accent-blue/10 text-accent-blue border border-accent-blue/30 capitalize">
            {file.category}
          </span>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDownload(file.id, file.name)
          }}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-accent-blue/10 text-accent-blue hover:bg-accent-blue/20 border border-accent-blue/30 hover:border-accent-blue/50 transition-all text-xs font-semibold"
        >
          <Download className="w-3.5 h-3.5" />
          Download
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onOpen(file.webViewLink)
          }}
          className="flex items-center justify-center px-3 py-2 rounded-lg bg-accent-purple/10 text-accent-purple hover:bg-accent-purple/20 border border-accent-purple/30 hover:border-accent-purple/50 transition-all"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}