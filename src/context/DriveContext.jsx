import React, { createContext, useContext, useState } from 'react'

const DriveContext = createContext()

export const DriveProvider = ({ children }) => {
  const [documents, setDocuments] = useState([])
  const [filteredDocuments, setFilteredDocuments] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const categories = {
    all: 'All Documents',
    handouts: 'Handouts',
    journals: 'Journals',
    projects: 'Projects'
  }

  const filterDocuments = (docs, category, query) => {
    let filtered = docs

    if (category !== 'all') {
      filtered = filtered.filter(doc => doc.category === category)
    }

    if (query.trim()) {
      filtered = filtered.filter(doc =>
        doc.name.toLowerCase().includes(query.toLowerCase()) ||
        doc.description?.toLowerCase().includes(query.toLowerCase())
      )
    }

    return filtered
  }

  const updateDocuments = (newDocs) => {
    setDocuments(newDocs)
    setFilteredDocuments(filterDocuments(newDocs, activeCategory, searchQuery))
  }

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setFilteredDocuments(filterDocuments(documents, category, searchQuery))
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    setFilteredDocuments(filterDocuments(documents, activeCategory, query))
  }

  const addDocument = (doc) => {
    const newDocs = [doc, ...documents]
    updateDocuments(newDocs)
  }

  const removeDocument = (docId) => {
    const newDocs = documents.filter(doc => doc.id !== docId)
    updateDocuments(newDocs)
  }

  const syncDocument = (docId) => {
    const updatedDocs = documents.map(doc =>
      doc.id === docId ? { ...doc, synced: true } : doc
    )
    updateDocuments(updatedDocs)
  }

  return (
    <DriveContext.Provider value={{
      documents,
      filteredDocuments,
      activeCategory,
      searchQuery,
      isLoading,
      categories,
      setIsLoading,
      updateDocuments,
      handleCategoryChange,
      handleSearch,
      addDocument,
      removeDocument,
      syncDocument
    }}>
      {children}
    </DriveContext.Provider>
  )
}

export const useDrive = () => {
  const context = useContext(DriveContext)
  if (!context) {
    throw new Error('useDrive must be used within DriveProvider')
  }
  return context
}