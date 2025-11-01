import React, { createContext, useState, useEffect } from 'react'

// AuthContext provides authentication state and helpers (login, register, logout)
export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load token from localStorage on mount (auto-login)
  useEffect(() => {
    const saved = localStorage.getItem('ty23_token')
    const savedUser = localStorage.getItem('ty23_user')
    if (saved) {
      setToken(saved)
      try {
        setUser(savedUser ? JSON.parse(savedUser) : null)
      } catch (e) {
        setUser(null)
      }
    }
    setLoading(false)
  }, [])

  const persist = (newToken, userObj) => {
    setToken(newToken)
    setUser(userObj || null)
    if (newToken) {
      localStorage.setItem('ty23_token', newToken)
      if (userObj) localStorage.setItem('ty23_user', JSON.stringify(userObj))
    } else {
      localStorage.removeItem('ty23_token')
      localStorage.removeItem('ty23_user')
    }
  }

  const login = (tokenValue, userObj) => {
    persist(tokenValue, userObj)
  }

  const logout = () => {
    persist(null, null)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
