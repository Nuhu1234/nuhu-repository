'use client'

import React, { useState } from 'react'
import { Search, LogOut, BookMarked, FolderOpen, Notebook } from 'lucide-react'
import { GoogleUser } from '@/hooks/useGoogleAuth'

interface NavigationProps {
  user: GoogleUser | null
  onLogout: () => void
  activeCategory: 'all' | 'handout' | 'project' | 'journal'
  onCategoryChange: (category: 'all' | 'handout' | 'project' | 'journal') => void
  onSearch: (query: string) => void
  searchQuery: string
}

export default function Navigation({
  user,
  onLogout,
  activeCategory,
  onCategoryChange,
  onSearch,
  searchQuery,
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 glass backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h2 className="text-xl font-bold text-accent-blue">Lumina</h2>
          </div>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 transition-all"
              />
            </div>
          </div>

          {/* Desktop categories */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => onCategoryChange('all')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                activeCategory === 'all'
                  ? 'bg-accent-blue/20 text-accent-blue border border-accent-blue/50'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <FolderOpen className="w-4 h-4" />
              <span className="text-sm">All</span>
            </button>
            <button
              onClick={() => onCategoryChange('handout')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                activeCategory === 'handout'
                  ? 'bg-accent-blue/20 text-accent-blue border border-accent-blue/50'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              <span className="text-sm">Handouts</span>
            </button>
            <button
              onClick={() => onCategoryChange('project')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                activeCategory === 'project'
                  ? 'bg-accent-blue/20 text-accent-blue border border-accent-blue/50'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <FolderOpen className="w-4 h-4" />
              <span className="text-sm">Projects</span>
            </button>
            <button
              onClick={() => onCategoryChange('journal')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                activeCategory === 'journal'
                  ? 'bg-accent-blue/20 text-accent-blue border border-accent-blue/50'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Notebook className="w-4 h-4" />
              <span className="text-sm">Journals</span>
            </button>
          </div>

          {/* User menu */}
          <div className="flex items-center gap-4">
            {user && (
              <div className="hidden sm:flex items-center gap-3">
                <img
                  src={user.picture}
                  alt={user.name}
                  className="w-8 h-8 rounded-full border border-accent-blue/50"
                />
                <span className="text-sm text-gray-300 hidden md:inline">{user.name}</span>
              </div>
            )}

            {user && (
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-red-400 hover:bg-red-400/10 transition-all"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-all"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`h-0.5 bg-white transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`h-0.5 bg-white transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`h-0.5 bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-white/10">
            <div className="mt-4 space-y-2">
              <div className="md:hidden mb-4">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => onSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
                  />
                </div>
              </div>
              <button
                onClick={() => {
                  onCategoryChange('all')
                  setIsMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeCategory === 'all'
                    ? 'bg-accent-blue/20 text-accent-blue'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <FolderOpen className="w-4 h-4" />
                All
              </button>
              <button
                onClick={() => {
                  onCategoryChange('handout')
                  setIsMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeCategory === 'handout'
                    ? 'bg-accent-blue/20 text-accent-blue'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <BookMarked className="w-4 h-4" />
                Handouts
              </button>
              <button
                onClick={() => {
                  onCategoryChange('project')
                  setIsMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeCategory === 'project'
                    ? 'bg-accent-blue/20 text-accent-blue'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <FolderOpen className="w-4 h-4" />
                Projects
              </button>
              <button
                onClick={() => {
                  onCategoryChange('journal')
                  setIsMenuOpen(false)
                }}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeCategory === 'journal'
                    ? 'bg-accent-blue/20 text-accent-blue'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Notebook className="w-4 h-4" />
                Journals
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}