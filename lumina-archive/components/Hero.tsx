'use client'

import React from 'react'
import { Sparkles } from 'lucide-react'

interface HeroProps {
  isAuthenticated: boolean
  onSignIn?: () => void
}

export default function Hero({ isAuthenticated, onSignIn }: HeroProps) {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Main heading with icon */}
        <div className="mb-6 inline-flex items-center justify-center">
          <div className="animate-float">
            <Sparkles className="w-12 h-12 text-accent-blue" />
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-accent-blue via-accent-purple to-pink-400 bg-clip-text text-transparent">
          Lumina Archive
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Your beautiful, glassmorphic academic dashboard. Manage handouts, projects, and journals seamlessly from your browser or phone.
        </p>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="glass glass-hover p-4 rounded-lg">
            <p className="text-sm text-accent-blue font-semibold mb-1">📁 Easy Storage</p>
            <p className="text-xs text-gray-400">Direct Google Drive integration</p>
          </div>
          <div className="glass glass-hover p-4 rounded-lg">
            <p className="text-sm text-accent-purple font-semibold mb-1">⚡ Instant Sync</p>
            <p className="text-xs text-gray-400">Real-time file synchronization</p>
          </div>
          <div className="glass glass-hover p-4 rounded-lg">
            <p className="text-sm text-pink-400 font-semibold mb-1">✨ Beautiful UI</p>
            <p className="text-xs text-gray-400">Glassmorphic design aesthetic</p>
          </div>
        </div>

        {/* Sign in button */}
        {!isAuthenticated && onSignIn && (
          <button
            onClick={onSignIn}
            className="glass glass-hover px-8 py-4 rounded-lg border border-accent-blue/50 hover:border-accent-blue text-accent-blue hover:text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-glow"
          >
            Sign In with Google
          </button>
        )}

        {isAuthenticated && (
          <div className="text-center">
            <p className="text-accent-blue text-sm font-semibold">
              ✓ Signed in successfully
            </p>
            <p className="text-gray-400 text-xs mt-2">Scroll down to access your documents</p>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent-blue rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-accent-blue rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}