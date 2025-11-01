import React, { useState, useContext } from 'react'
import { loginUser } from '../utils/api'
import { AuthContext } from '../context/AuthContext'

export default function Login({ goRegister }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { login } = useContext(AuthContext)

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) return setError('Email and password required')
    setLoading(true)
    setError(null)
    try {
      const res = await loginUser({ email, password })
      // expect { token, user }
      if (res.token) {
        login(res.token, res.user || { email })
      } else {
        throw new Error('Invalid login response')
      }
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="card form-card">
      <h2>Login</h2>
      <form onSubmit={onSubmit} className="form">
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        {error && <div className="error">{error}</div>}

        <div className="form-actions">
          <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
          <button type="button" className="btn link" onClick={() => goRegister && goRegister()}>Create account</button>
        </div>
      </form>
    </div>
  )
}
