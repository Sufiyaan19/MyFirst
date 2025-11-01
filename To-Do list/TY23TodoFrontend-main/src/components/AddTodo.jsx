import React, { useState, useContext } from 'react'
import { createTask } from '../utils/api'
import { AuthContext } from '../context/AuthContext'

export default function AddTodo({ onAdded }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { token } = useContext(AuthContext)

  const submit = async (e) => {
    e && e.preventDefault()
    if (!title.trim()) return setError('Title required')
    setLoading(true)
    setError(null)
    try {
      const created = await createTask(token, { title: title.trim(), description: description.trim() })
      setTitle('')
      setDescription('')
      if (onAdded) onAdded(created)
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  return (
    <form className="add-todo" onSubmit={submit}>
      <input className="input" placeholder="New todo title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input className="input" placeholder="Optional description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add'}</button>
      {error && <div className="error">{error}</div>}
    </form>
  )
}
