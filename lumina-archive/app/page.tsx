'use client'

import React, { useEffect, useState, useCallback } from 'react'
import Hero from '@/components/Hero'
import Navigation from '@/components/Navigation'
import DocumentGrid from '@/components/DocumentGrid'
import FAB from '@/components/FAB'
import { useGoogleAuth } from '@/hooks/useGoogleAuth'
import { useGoogleDrive } from '@/hooks/useGoogleDrive'

export default function Home() {
  const { user, isAuthenticated, handleSignIn, logout } = useGoogleAuth()
  const { files, loading, fetchFiles, getFilteredFiles, searchFiles, downloadFile, openPicker } = useGoogleDrive()
  const [activeCategory, setActiveCategory] = useState<'all' | 'handout' | 'project' | 'journal'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [displayedFiles, setDisplayedFiles] = useState(files)
  const [showDashboard, setShowDashboard] = useState(false)

  // Update displayed files based on search and category
  useEffect(() => {
    if (searchQuery.trim()) {
      setDisplayedFiles(searchFiles(searchQuery))
    } else if (activeCategory === 'all') {
      setDisplayedFiles(getFilteredFiles())
    } else {
      setDisplayedFiles(getFilteredFiles(activeCategory))
    }
  }, [searchQuery, activeCategory, files, searchFiles, getFilteredFiles])

  // Fetch files when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchFiles()
      setShowDashboard(true)
    } else {
      setShowDashboard(false)
    }
  }, [isAuthenticated, fetchFiles])

  const handleSignInClick = useCallback(() => {
    if (window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '',
        callback: handleSignIn,
      })

      const buttonElement = document.getElementById('sign-in-button')
      if (buttonElement) {
        window.google.accounts.id.renderButton(buttonElement, {
          theme: 'dark',
          size: 'large',
          text: 'signin',
        })
      }
    }
  }, [handleSignIn])

  const handleQuickUpload = useCallback(() => {
    if (window.google?.picker) {
      openPicker((selectedFiles) => {
        console.log('Files selected for upload:', selectedFiles)
        // In a real implementation, you would upload these to Drive
      })
    } else {
      console.log('Google Picker not loaded')
    }
  }, [openPicker])

  useEffect(() => {
    handleSignInClick()
  }, [handleSignInClick])

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Hero section - always visible initially */}
      {!showDashboard && (
        <Hero isAuthenticated={isAuthenticated} onSignIn={handleSignInClick} />
      )}

      {/* Google Sign-In button holder */}
      <div id="sign-in-button" className={`${showDashboard ? 'hidden' : 'hidden'}`}></div>

      {/* Dashboard - shown when authenticated */}
      {showDashboard && (
        <>
          {/* Navigation bar */}
          <Navigation
            user={user}
            onLogout={logout}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSearch={setSearchQuery}
            searchQuery={searchQuery}
          />

          {/* Main content area */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Section header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                {activeCategory === 'all' && 'All Documents'}
                {activeCategory === 'handout' && 'Handouts'}
                {activeCategory === 'project' && 'Projects'}
                {activeCategory === 'journal' && 'Journals'}
              </h2>
              <p className="text-gray-400 text-sm">
                {displayedFiles.length} document{displayedFiles.length !== 1 ? 's' : ''} found
              </p>
            </div>

            {/* Document grid */}
            <DocumentGrid
              files={displayedFiles}
              loading={loading}
              onDownload={downloadFile}
            />
          </main>

          {/* Floating Action Button */}
          <FAB onQuickUpload={handleQuickUpload} isAuthenticated={isAuthenticated} />

          {/* Refresh button in footer */}
          <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-12 border-t border-white/10">
            <button
              onClick={() => fetchFiles()}
              disabled={loading}
              className="px-6 py-2 rounded-lg glass glass-hover text-accent-blue hover:text-white font-semibold transition-all disabled:opacity-50"
            >
              {loading ? 'Refreshing...' : 'Refresh Documents'}
            </button>
          </footer>
        </>
      )}
    </div>
  )
}