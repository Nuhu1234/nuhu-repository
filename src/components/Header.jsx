import React from 'react'
import { LogOut, User, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export const Header = ({ isOpen, setIsOpen }) => {
  const { user, logout } = useAuth()

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="glass-bg border-b border-slate-700/50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600"></div>
            <span className="font-bold text-lg hidden sm:inline">Lumina</span>
          </div>

          {/* Desktop Navigation */}
          {user && (
            <div className="hidden md:flex items-center gap-6">
              <nav className="flex gap-8">
                <a href="#" className="text-slate-300 hover:text-white transition-colors">Dashboard</a>
                <a href="#" className="text-slate-300 hover:text-white transition-colors">Documents</a>
                <a href="#" className="text-slate-300 hover:text-white transition-colors">Settings</a>
              </nav>

              <div className="flex items-center gap-4 pl-4 border-l border-slate-700/50">
                <div className="flex items-center gap-3">
                  {user.picture && (
                    <img
                      src={user.picture}
                      alt={user.name}
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                  <span className="text-sm text-slate-300">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </div>
          )}

          {/* Mobile menu button */}
          {user && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && user && (
        <div className="glass-bg md:hidden border-b border-slate-700/50 px-6 py-4">
          <nav className="flex flex-col gap-4">
            <a href="#" className="text-slate-300 hover:text-white transition-colors">Dashboard</a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors">Documents</a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors">Settings</a>
            <button
              onClick={logout}
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <LogOut size={18} /> Logout
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}