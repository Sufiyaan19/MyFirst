import React, { useContext, useEffect, useState } from 'react'
import './App.css'
import { AuthContext } from './context/AuthContext'
import Register from './components/Register'
import Login from './components/Login'
import TodoList from './components/TodoList'

// App: manages simple route state: 'login' | 'register' | 'todos'
export default function App() {
  const { token, loading } = useContext(AuthContext)
  const [route, setRoute] = useState('login')

  useEffect(() => {
    if (token) setRoute('todos')
    else if (route === 'todos') setRoute('login')
  }, [token])

  if (loading) return <div className="center">Loading...</div>

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Todo-List </h1>
      </header>

      <main className="app-main">
        {route === 'login' && <Login goRegister={() => setRoute('register')} />}
        {route === 'register' && <Register goLogin={() => setRoute('login')} />}
        {route === 'todos' && <TodoList />}
      </main>

      <footer className="app-footer">Simple Todo • Vite + React</footer>
    </div>
  )
}
