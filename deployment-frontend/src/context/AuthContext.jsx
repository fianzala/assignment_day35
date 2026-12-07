import { createContext, useContext, useState } from 'react'
import { loginUser } from '../api/servicesApi.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null')
    } catch {
      return null
    }
  })

  async function login(username, password) {
    const token = await loginUser({ username, password })
    const signedInUser = { username, token }

    localStorage.setItem('user', JSON.stringify(signedInUser))
    setUser(signedInUser)
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)