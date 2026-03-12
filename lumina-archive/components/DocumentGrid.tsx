'use client'

import React from 'react'
import DocumentCard from './DocumentCard'
import { DriveFile } from '@/hooks/useGoogleDrive'
import { Loader2, FileX } from 'lucide-react'

interface DocumentGridProps {
  files: DriveFile[]
  loading: boolean
  onDownload: (fileId: string, fileName: string) => void
}

export default function DocumentGrid({
  files,
  loading,
  onDownload,
}: DocumentGridProps) {
  const handleOpen = (url: string) => {
    window.open(url, '_blank')
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-accent-blue animate-spin mb-4" />
        <p className="text-gray-400 text-sm">Loading your documents...</p>
      </div>
    )
  }

  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <FileX className="w-12 h-12 text-gray-500 mb-4" />
        <p className="text-gray-400 text-sm">No documents found</p>
        <p className="text-gray-500 text-xs mt-1">Try adjusting your search or category filters</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {files.map((file) => (
        <DocumentCard
          key={file.id}
          file={file}
          onDownload={onDownload}
          onOpen={handleOpen}
        />
      ))}
    </div>
  )
}