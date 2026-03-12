import React from 'react'
import { Plus } from 'lucide-react'

export const FloatingActionButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-blue-500/50 flex items-center justify-center transition-all duration-300 transform hover:scale-110 z-40"
      title="Quick Upload"
    >
      <Plus size={28} className="text-white" />
    </button>
  )
}