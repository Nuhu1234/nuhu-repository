import React, { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export const Login = () => {
  const { login } = useAuth()

  useEffect(() => {
    login()
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600">
          <span className="text-3xl">📚</span>
        </div>

        <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          Lumina Archive
        </h1>

        <p className="text-slate-300 mb-8">
          Sign in with your Google account to manage your academic documents
        </p>

        <div
          id="google-signin-button"
          className="flex justify-center mb-6"
        ></div>

        <p className="text-xs text-slate-500 mt-6">
          Secure. Direct. Cloud-powered.
        </p>
      </div>
    </div>
  )
}