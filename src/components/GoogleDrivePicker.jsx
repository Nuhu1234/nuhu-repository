import React, { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useDrive } from '../context/DriveContext'

export const GoogleDrivePicker = ({ onFileSelected, isOpen, onClose }) => {
  const { user, accessToken } = useAuth()
  const { addDocument } = useDrive()

  useEffect(() => {
    if (!isOpen) return

    // Load Google Picker script
    if (!window.gapi) {
      const script = document.createElement('script')
      script.src = 'https://apis.google.com/js/picker-and-drive-upload.js'
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }

    if (window.gapi && window.google?.picker) {
      openPicker()
    }
  }, [isOpen])

  const openPicker = () => {
    if (!window.google?.picker) {
      console.error('Google Picker API not loaded')
      return
    }

    const picker = new window.google.picker.PickerBuilder()
      .addView(window.google.picker.ViewId.DOCS)
      .addView(window.google.picker.ViewId.SPREADSHEETS)
      .addView(window.google.picker.ViewId.PRESENTATIONS)
      .addView(window.google.picker.ViewId.PDFS)
      .addView(window.google.picker.ViewId.IMAGES)
      .setOAuthToken(accessToken || localStorage.getItem('authToken'))
      .setCallback(pickerCallback)
      .build()

    picker.setVisible(true)
  }

  const pickerCallback = (data) => {
    if (data.action === window.google.picker.Action.PICKED) {
      const doc = data.docs[0]

      const newDocument = {
        id: doc.id,
        name: doc.name,
        date: new Date().toISOString(),
        category: 'all',
        synced: true,
        size: doc.sizeBytes || 0,
        url: doc.url,
        mimeType: doc.mimeType
      }

      addDocument(newDocument)
      onClose?.()
    } else if (data.action === window.google.picker.Action.CANCEL) {
      onClose?.()
    }
  }

  // Fallback UI for local file upload
  const handleLocalUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const newDocument = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          date: new Date().toISOString(),
          category: 'all',
          synced: false,
          size: file.size,
          url: event.target?.result,
          mimeType: file.type
        }
        addDocument(newDocument)
        onClose?.()
      }
      reader.readAsDataURL(file)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass-bg rounded-xl max-w-md w-full p-8">
        <h2 className="text-2xl font-bold mb-6">Upload Document</h2>

        <div className="space-y-4">
          <button
            onClick={openPicker}
            className="w-full px-4 py-3 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg font-semibold transition-colors"
          >
            Choose from Google Drive
          </button>

          <div className="relative">
            <input
              type="file"
              onChange={handleLocalUpload}
              className="hidden"
              id="file-input"
            />
            <label
              htmlFor="file-input"
              className="block w-full px-4 py-3 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-lg font-semibold transition-colors text-center cursor-pointer"
            >
              Upload from Computer
            </label>
          </div>

          <button
            onClick={onClose}
            className="w-full px-4 py-3 bg-slate-700/30 hover:bg-slate-700/50 text-slate-300 rounded-lg font-semibold transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}