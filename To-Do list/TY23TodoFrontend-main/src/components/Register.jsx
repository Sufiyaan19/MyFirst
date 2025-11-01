import React, { useState, useContext } from 'react'
import { registerUser } from '../utils/api'
import { AuthContext } from '../context/AuthContext'

export default function Register({ goLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { login } = useContext(AuthContext)

  const validate = () => {
    if (!email || !password) return 'Email and password required'
    if (password.length < 6) return 'Password must be at least 6 characters'
    if (password !== confirm) return 'Passwords do not match'
    return null
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const v = validate()
    if (v) return setError(v)
    setLoading(true)
    setError(null)
    try {
      // backend expected { email, password }
      const res = await registerUser({ email, password })
      // if backend returns token, auto-login
      if (res.token) {
        login(res.token, res.user || { email })
      } else {
        // if registration returns only success, navigate to login
        if (goLogin) goLogin()
      }
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="card form-card">
      <h2>Create account</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        <label>
          Confirm Password
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        </label>

        {error && <div className="error">{error}</div>}

        <div className="form-actions">
          <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
          <button type="button" className="btn link" onClick={() => goLogin && goLogin()}>Have an account? Login</button>
        </div>
      </form>
    </div>
  )
}
