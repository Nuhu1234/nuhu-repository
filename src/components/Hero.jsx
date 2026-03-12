import React from 'react'
import { Cloud, BookOpen, Sparkles } from 'lucide-react'

export const Hero = ({ onGetStarted }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/20 blur-3xl"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-bg">
          <Sparkles size={16} className="text-blue-400" />
          <span className="text-sm text-blue-300">Welcome to Lumina Archive</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 leading-tight">
          Your Academic Cloud Sanctuary
        </h1>

        <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Manage handouts, journals, and projects with elegance. Connect directly to Google Drive. No servers, no complications—just pure, frictionless productivity.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/50"
          >
            Get Started
          </button>
          <button className="px-8 py-4 glass-bg hover:bg-glass-200 rounded-lg font-semibold transition-all duration-300">
            Learn More
          </button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="glass-bg-dark p-6 rounded-xl">
            <Cloud className="w-10 h-10 text-blue-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Cloud Sync</h3>
            <p className="text-sm text-slate-400">Direct Google Drive integration with instant sync</p>
          </div>
          <div className="glass-bg-dark p-6 rounded-xl">
            <BookOpen className="w-10 h-10 text-purple-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Smart Organization</h3>
            <p className="text-sm text-slate-400">Filter by handouts, journals, and projects</p>
          </div>
          <div className="glass-bg-dark p-6 rounded-xl">
            <Sparkles className="w-10 h-10 text-pink-400 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Glassmorphic UI</h3>
            <p className="text-sm text-slate-400">Beautiful, modern interface for all devices</p>
          </div>
        </div>
      </div>
    </section>
  )
}