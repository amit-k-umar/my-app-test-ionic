import { } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useNotes } from '../contexts/NotesContext'

export default function NoteDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getNote } = useNotes()

  const note = id ? getNote(id) : undefined

  if (!note) {
    return (
      <div className="noteDetail">
        <div className="detailHeader">
          <Link to="/" className="btn">Back</Link>
        </div>
        <p className="empty">Note not found.</p>
      </div>
    )
  }

  function handleDelete() {
  //  deleteNote(note.id)
    navigate('/')
  }

  return (
    <article className="noteDetail">
      <div className="detailHeader">
        <Link to="/" className="btn">Back</Link>
        <div>
          <h2>{note.title}</h2>
          <div className="noteDate">{new Date(note.createdAt).toLocaleString()}</div>
        </div>
        <button className="btn danger" onClick={handleDelete}>Delete</button>
      </div>
      <div className="detailContent">
        {note.content ? <pre>{note.content}</pre> : <p className="emptyContent">(no content)</p>}
      </div>
    </article>
  )
}
