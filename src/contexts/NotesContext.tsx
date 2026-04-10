import React, { createContext, useContext, useEffect, useState } from 'react'

export type Note = {
  id: string
  title: string
  content: string
  createdAt: string
}

const STORAGE_KEY = 'myapp_notes_v1'

function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Note[]
  } catch {
    return []
  }
}

function saveNotes(notes: Note[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
}

type NotesContextType = {
  notes: Note[]
  addNote: (title: string, content: string) => void
  deleteNote: (id: string) => void
  getNote: (id: string) => Note | undefined
}

const NotesContext = createContext<NotesContextType | undefined>(undefined)

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>(() => loadNotes())

  useEffect(() => {
    saveNotes(notes)
  }, [notes])

  function addNote(title: string, content: string) {
    const n: Note = {
      id: String(Date.now()) + Math.random().toString(36).slice(2, 7),
      title: title.trim(),
      content,
      createdAt: new Date().toISOString(),
    }
    setNotes((s) => [n, ...s])
  }

  function deleteNote(id: string) {
    setNotes((s) => s.filter((n) => n.id !== id))
  }

  function getNote(id: string) {
    return notes.find((n) => n.id === id)
  }

  return (
    <NotesContext.Provider value={{ notes, addNote, deleteNote, getNote }}>
      {children}
    </NotesContext.Provider>
  )
}

export function useNotes() {
  const ctx = useContext(NotesContext)
  if (!ctx) throw new Error('useNotes must be used within NotesProvider')
  return ctx
}

export default NotesContext
