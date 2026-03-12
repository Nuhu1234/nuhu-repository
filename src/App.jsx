import React, { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { DriveProvider, useDrive } from './context/DriveContext'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Login } from './components/Login'
import { Dashboard } from './components/Dashboard'
import { FloatingActionButton } from './components/FloatingActionButton'
import { GoogleDrivePicker } from './components/GoogleDrivePicker'

const AppContent = () => {
  const { user, isLoading } = useAuth()
  const [showDashboard, setShowDashboard] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  useEffect(() => {
    const savedDocs = localStorage.getItem('documents')
    if (savedDocs && user) {
      const { updateDocuments } = useDrive()
      updateDocuments(JSON.parse(savedDocs))
    }
  }, [user])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-300">Loading Lumina Archive...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Login />
  }

  return (
    <div>
      <Header isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />

      {!showDashboard ? (
        <>
          <Hero onGetStarted={() => setShowDashboard(true)} />
        </>
      ) : (
        <>
          <Dashboard onOpenPicker={() => setIsPickerOpen(true)} />
          <FloatingActionButton onClick={() => setIsPickerOpen(true)} />
        </>
      )}

      <GoogleDrivePicker
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
      />
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <DriveProvider>
        <AppContent />
      </DriveProvider>
    </AuthProvider>
  )
}

export default App