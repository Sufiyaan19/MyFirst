// Centralized API utilities using Fetch API and environment base URL
const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

function authHeader(token) {
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function request(path, { method = 'GET', token, body } = {}) {
  const headers = { 'Content-Type': 'application/json', ...authHeader(token) }
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const text = await res.text()
  let data = null
  try { data = text ? JSON.parse(text) : null } catch (e) { data = text }

  if (!res.ok) {
    const message = (data && data.message) || res.statusText || 'API error'
    throw new Error(message)
  }
  return data
}

// Auth endpoints
export const registerUser = (payload) => request('/users/register', { method: 'POST', body: payload })
export const loginUser = (payload) => request('/users/login', { method: 'POST', body: payload })

// Tasks endpoints (per requirement: `${VITE_API_BASE}/tasks`)
export const getTasks = (token) => request('/tasks', { method: 'GET', token })
export const createTask = (token, payload) => request('/tasks', { method: 'POST', token, body: payload })
export const updateTask = (token, id, payload) => request(`/tasks/${id}`, { method: 'PUT', token, body: payload })
export const patchTask = (token, id, payload) => request(`/tasks/${id}`, { method: 'PATCH', token, body: payload })
export const deleteTask = (token, id) => request(`/tasks/${id}`, { method: 'DELETE', token })

export default { registerUser, loginUser, getTasks, createTask, updateTask, patchTask, deleteTask }
