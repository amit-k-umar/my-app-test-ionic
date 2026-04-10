import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNotes } from '../contexts/NotesContext'

export default function Home() {
  const { notes, addNote } = useNotes()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  function handleSave() {
    const t = title.trim()
    if (!t) return
    addNote(t, content)
    setTitle('')
    setContent('')
  }

  return (
    <>
      <main>
        <section className="createNote">
          <h2>Create a note</h2>
          <input
            className="titleInput"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="contentInput"
            placeholder="Write your note here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="actions">
            <button onClick={handleSave} disabled={!title.trim()} className="btn primary">Save</button>
            <button
              onClick={() => {
                setTitle('')
                setContent('')
              }}
              className="btn"
            >
              Clear
            </button>
          </div>
        </section>

        <section className="notesList">
          <h2>Your notes</h2>
          {notes.length === 0 ? (
            <p className="empty">No notes yet. Create one above.</p>
          ) : (
            <ul>
              {notes.map((n) => (
                <li key={n.id} className="noteItem">
                  <Link to={`/note/${n.id}`} style={{ display: 'flex', justifyContent: 'space-between', width: '100%', color: 'inherit', textDecoration: 'none' }}>
                    <div className="noteTitle">{n.title}</div>
                    <div className="noteDate">{new Date(n.createdAt).toLocaleString()}</div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  )
}
