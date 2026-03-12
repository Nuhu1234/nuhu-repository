'use client'

import React, { useState } from 'react'
import { Plus, Upload, Zap } from 'lucide-react'

interface FABProps {
  onQuickUpload: () => void
  isAuthenticated: boolean
}

export default function FAB({ onQuickUpload, isAuthenticated }: FABProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (!isAuthenticated) return null

  return (
    <>
      {/* FAB */}
      <div className="fixed bottom-8 right-8 z-30">
        <button
          onClick={() => {
            setIsOpen(!isOpen)
          }}
          className="group relative w-14 h-14 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple flex items-center justify-center shadow-glow hover:shadow-lg transform hover:scale-110 transition-all duration-300"
        >
          <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple opacity-0 group-hover:opacity-100 transition-opacity blur`}></div>
          <Plus className={`w-6 h-6 text-white relative z-10 transition-transform ${isOpen ? 'rotate-45' : ''}`} />
        </button>

        {/* Menu items */}
        {isOpen && (
          <div className="absolute bottom-20 right-0 space-y-2 animate-fade-in">
            <button
              onClick={() => {
                onQuickUpload()
                setIsOpen(false)
              }}
              className="group flex items-center justify-end gap-3 p-3 rounded-full glass glass-hover hover:shadow-glow transition-all transform hover:scale-110"
              title="Quick Upload"
            >
              <span className="text-xs text-gray-300 font-semibold px-2 py-1 rounded bg-white/5 whitespace-nowrap">
                Quick Upload
              </span>
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-blue/50 to-accent-purple/50 flex items-center justify-center group-hover:from-accent-blue/80 group-hover:to-accent-purple/80 transition-all">
                <Upload className="w-5 h-5 text-white" />
              </div>
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="group flex items-center justify-end gap-3 p-3 rounded-full glass glass-hover hover:shadow-glow transition-all transform hover:scale-110"
              title="Sync Now"
            >
              <span className="text-xs text-gray-300 font-semibold px-2 py-1 rounded bg-white/5 whitespace-nowrap">
                Sync Now
              </span>
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400/50 to-emerald-400/50 flex items-center justify-center group-hover:from-green-400/80 group-hover:to-emerald-400/80 transition-all">
                <Zap className="w-5 h-5 text-white" />
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Backdrop when menu is open */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </>
  )
}