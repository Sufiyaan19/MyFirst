import React, { useState, useContext } from 'react'
import { patchTask, updateTask, deleteTask } from '../utils/api'
import { AuthContext } from '../context/AuthContext'

export default function TodoItem({ item, onUpdated, onDeleted }) {
  const { token } = useContext(AuthContext)
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(item.title || '')
  const [description, setDescription] = useState(item.description || '')
  const [saving, setSaving] = useState(false)

  const toggleComplete = async () => {
    try {
      const updated = await patchTask(token, item._id || item.id, { completed: !item.completed })
      onUpdated && onUpdated(updated)
    } catch (e) {
      console.error(e)
    }
  }

  const save = async () => {
    setSaving(true)
    try {
      const updated = await updateTask(token, item._id || item.id, { title, description })
      setEditing(false)
      onUpdated && onUpdated(updated)
    } catch (e) {
      console.error(e)
    } finally { setSaving(false) }
  }

  const remove = async () => {
    if (!confirm('Delete this todo?')) return
    try {
      await deleteTask(token, item._id || item.id)
      onDeleted && onDeleted(item)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className={`todo-item ${item.completed ? 'completed' : ''}`} title={item.description || ''}>
      <div className="left">
        <input type="checkbox" checked={!!item.completed} onChange={toggleComplete} />
      </div>

      <div className="body">
        {!editing ? (
          <>
            <div className="title">{item.title}</div>
            {item.description && <div className="desc">{item.description}</div>}
          </>
        ) : (
          <div className="edit">
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
            <input value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
        )}
      </div>

      <div className="actions">
        {!editing ? (
          <>
            <button className="btn" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn danger" onClick={remove}>Delete</button>
          </>
        ) : (
          <>
            <button className="btn primary" onClick={save} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
            <button className="btn" onClick={() => setEditing(false)}>Cancel</button>
          </>
        )}
      </div>
    </div>
  )
}
