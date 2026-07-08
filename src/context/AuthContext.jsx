import { createContext, useContext, useState, useEffect } from 'react'

// NOTE: This project's zip did not include a backend, so authentication runs
// fully client-side (localStorage) for now. When the ORIA Jewels API is ready,
// swap the three functions below to call AuthAPI from services/api.js instead.

const AuthContext = createContext(null)
const USERS_KEY = 'oria_users'
const SESSION_KEY = 'oria_session'

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || [] } catch { return [] }
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const session = localStorage.getItem(SESSION_KEY)
      if (session) setUser(JSON.parse(session))
    } catch {}
    setLoading(false)
  }, [])

  const register = async ({ name, email, password }) => {
    const users = getUsers()
    if (users.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new Error('An account with this email already exists.')
    }
    const newUser = { id: Date.now(), name: name.trim(), email: email.trim(), password }
    saveUsers([...users, newUser])
    const publicUser = { id: newUser.id, name: newUser.name, email: newUser.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser))
    setUser(publicUser)
    return publicUser
  }

  const login = async (email, password) => {
    const users = getUsers()
    const found = users.find(
      u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    )
    if (!found) throw new Error('Invalid email or password.')
    const publicUser = { id: found.id, name: found.name, email: found.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser))
    setUser(publicUser)
    return publicUser
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, isAuth: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
