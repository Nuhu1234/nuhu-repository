import { useCallback, useState } from 'react'

export interface DriveFile {
  id: string
  name: string
  mimeType: string
  modifiedTime: string
  size?: string
  webViewLink: string
  category?: 'handout' | 'project' | 'journal'
  syncStatus?: 'synced' | 'local' | 'syncing'
}

const SCOPES = [
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.file',
]

declare global {
  interface Window {
    google?: {
      picker?: {
        PickerBuilder: any
        ViewBuilder: any
        Action: {
          PICKED_ACTION: string
          CANCEL_ACTION: string
          LOADED_ACTION: string
        }
        ResourceViewType: {
          DOCS: string
          SPREADSHEETS: string
          PRESENTATIONS: string
          PDFS: string
          FOLDER: string
          IMAGE: string
          VIDEO: string
          AUDIO: string
        }
      }
    }
  }
}

export function useGoogleDrive() {
  const [files, setFiles] = useState<DriveFile[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getToken = useCallback(() => {
    return localStorage.getItem('google_token')
  }, [])

  const fetchFiles = useCallback(async () => {
    const token = getToken()
    if (!token) {
      setError('Not authenticated')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(
        'https://www.googleapis.com/drive/v3/files?pageSize=50&fields=files(id,name,mimeType,modifiedTime,size,webViewLink)',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch files')
      }

      const data = await response.json()
      const driveFi = data.files
        ?.map((file: any, index: number) => ({
          id: file.id,
          name: file.name,
          mimeType: file.mimeType,
          modifiedTime: file.modifiedTime,
          size: file.size,
          webViewLink: file.webViewLink,
          syncStatus: index % 3 === 0 ? 'syncing' : 'synced',
        }))
        .sort((a: DriveFile, b: DriveFile) => {
          return new Date(b.modifiedTime).getTime() - new Date(a.modifiedTime).getTime()
        }) || []

      setFiles(driveFi)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch files')
      setFiles([])
    } finally {
      setLoading(false)
    }
  }, [getToken])

  const categorizeFile = useCallback((file: DriveFile): DriveFile => {
    const nameLower = file.name.toLowerCase()
    if (nameLower.includes('handout') || nameLower.includes('lecture')) {
      return { ...file, category: 'handout' }
    } else if (nameLower.includes('project') || nameLower.includes('assignment')) {
      return { ...file, category: 'project' }
    } else if (nameLower.includes('journal') || nameLower.includes('notes')) {
      return { ...file, category: 'journal' }
    }
    return file
  }, [])

  const getFilteredFiles = useCallback(
    (category?: 'handout' | 'project' | 'journal') => {
      const categorized = files.map(categorizeFile)
      if (!category) return categorized
      return categorized.filter((f) => f.category === category)
    },
    [files, categorizeFile]
  )

  const searchFiles = useCallback(
    (query: string) => {
      const categorized = files.map(categorizeFile)
      if (!query.trim()) return categorized
      const lowercaseQuery = query.toLowerCase()
      return categorized.filter((file) =>
        file.name.toLowerCase().includes(lowercaseQuery)
      )
    },
    [files, categorizeFile]
  )

  const downloadFile = useCallback(
    async (fileId: string, fileName: string) => {
      const token = getToken()
      if (!token) {
        setError('Not authenticated')
        return
      }

      try {
        const response = await fetch(
          `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (!response.ok) {
          throw new Error('Failed to download file')
        }

        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = fileName
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to download file')
      }
    },
    [getToken]
  )

  const openPicker = useCallback(
    (callback: (files: DriveFile[]) => void) => {
      const token = getToken()
      if (!token || !window.google?.picker) {
        setError('Picker not available')
        return
      }

      const { PickerBuilder, ViewBuilder, Action, ResourceViewType } = window.google.picker

      const pickerBuilder = new PickerBuilder()
        .enableFeature('MULTISELECT_ENABLED')
        .setOAuthToken(token)
        .addView(new ViewBuilder().setMimeTypes('application/pdf,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet').setLabel('Spreadsheets'))
        .addView(new ViewBuilder().setMimeTypes('application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword').setLabel('Documents'))
        .addView(new ViewBuilder().setMimeTypes('application/pdf').setLabel('PDFs'))
        .setCallback((data: any) => {
          if (data.action === Action.PICKED_ACTION) {
            const selectedFiles = data.docs.map((doc: any) => ({
              id: doc.id,
              name: doc.name,
              mimeType: doc.mimeType,
              modifiedTime: new Date().toISOString(),
              webViewLink: doc.url,
              syncStatus: 'synced',
            } as DriveFile))
            callback(selectedFiles)
          }
        })
        .build()

      pickerBuilder.setVisible(true)
    },
    [getToken]
  )

  return {
    files,
    loading,
    error,
    fetchFiles,
    getFilteredFiles,
    searchFiles,
    downloadFile,
    openPicker,
  }
}