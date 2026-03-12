import { useEffect, useState, useCallback } from 'react'

export interface GoogleUser {
  id: string
  name: string
  email: string
  picture: string
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: any) => void
          renderButton: (element: HTMLElement, options: any) => void
          prompt: () => void
        }
      }
    }
  }
}

export function useGoogleAuth() {
  const [user, setUser] = useState<GoogleUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const decodeToken = useCallback((token: string): GoogleUser | null => {
    try {
      const base64Url = token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      )
      const payload = JSON.parse(jsonPayload)
      return {
        id: payload.sub,
        name: payload.name,
        email: payload.email,
        picture: payload.picture,
      }
    } catch (err) {
      console.error('Failed to decode token:', err)
      return null
    }
  }, [])

  const handleSignIn = useCallback((response: any) => {
    try {
      const userData = decodeToken(response.credential)
      if (userData) {
        setUser(userData)
        localStorage.setItem('google_token', response.credential)
        localStorage.setItem('google_user', JSON.stringify(userData))
        setError(null)
      }
    } catch (err) {
      setError('Failed to sign in')
      console.error(err)
    }
  }, [decodeToken])

  useEffect(() => {
    const storedUser = localStorage.getItem('google_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (err) {
        localStorage.removeItem('google_user')
        localStorage.removeItem('google_token')
      }
    }
    setLoading(false)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('google_token')
    localStorage.removeItem('google_user')
  }, [])

  return {
    user,
    loading,
    error,
    handleSignIn,
    logout,
    isAuthenticated: !!user,
  }
}