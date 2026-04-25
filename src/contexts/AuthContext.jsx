import { createContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    setError(null)
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const foundUser = users.find(u => u.email === email && u.password === password)
    
    if (!foundUser) {
      setError('Invalid email or password')
      return false
    }

    const userData = { id: foundUser.id, email: foundUser.email, name: foundUser.name }
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    navigate('/')
    return true
  }

  const register = (name, email, password) => {
    setError(null)
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    if (users.find(u => u.email === email)) {
      setError('Email already registered')
      return false
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password
    }
    
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    const userData = { id: newUser.id, email: newUser.email, name: newUser.name }
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    navigate('/')
    return true
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
    navigate('/auth')
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, setError, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}