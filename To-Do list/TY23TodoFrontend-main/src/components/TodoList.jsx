import React, { useContext, useEffect, useState } from 'react'
import { getTasks } from '../utils/api'
import { AuthContext } from '../context/AuthContext'
import AddTodo from './AddTodo'
import TodoItem from './TodoItem'
import FilterBar from './FilterBar'

export default function TodoList() {
  const { token, logout } = useContext(AuthContext)
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getTasks(token)
      // backend may return array directly or within data.tasks
      setTodos(Array.isArray(data) ? data : (data.tasks || []))
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  useEffect(() => { if (token) load() }, [token])

  const handleAdded = (item) => {
    setTodos((s) => [item, ...s])
  }

  const handleUpdated = (updated) => {
    setTodos((s) => s.map((t) => (t._id === updated._id || t.id === updated.id) ? updated : t))
  }

  const handleDeleted = (deleted) => {
    setTodos((s) => s.filter((t) => t._id !== deleted._id && t.id !== deleted.id))
  }

  const filtered = todos.filter((t) => {
    if (filter === 'all') return true
    if (filter === 'completed') return !!t.completed
    if (filter === 'pending') return !t.completed
    return true
  })

  return (
    <div className="card todos-card">
      <div className="todos-header">
        <h2>Your Todos</h2>
        <div>
          <button className="btn secondary" onClick={() => { logout() }}>Logout</button>
        </div>
      </div>

      <AddTodo onAdded={handleAdded} />

      <FilterBar filter={filter} setFilter={setFilter} />

      {loading && <div className="muted">Loading todos...</div>}
      {error && <div className="error">{error}</div>}

      <div className="todos-list">
        {filtered.length === 0 && !loading && <div className="muted">No todos yet. Add one above.</div>}
        {filtered.map((t) => (
          <TodoItem key={t._id || t.id} item={t} onUpdated={handleUpdated} onDeleted={handleDeleted} />
        ))}
      </div>
    </div>
  )
}
