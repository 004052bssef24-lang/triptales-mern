import { useCallback, useMemo, useState } from 'react'
import { TOKEN_KEY, USER_KEY } from '../constants.js'
import { AuthContext } from './AuthContext.js'

function readStoredUser() {
  const storedUser = localStorage.getItem(USER_KEY)

  if (!storedUser) return null

  let user
  try {
    user = JSON.parse(storedUser)
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }

  if (user && typeof user === 'object' && !Array.isArray(user)) return user

  localStorage.removeItem(USER_KEY)
  return null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))

  const login = useCallback((data) => {
    if (typeof data?.token !== 'string' || !data.token.trim()) {
      throw new Error('A non-empty token is required to log in.')
    }

    const { token: nextToken, ...profile } = data
    localStorage.setItem(TOKEN_KEY, nextToken)
    localStorage.setItem(USER_KEY, JSON.stringify(profile))
    setToken(nextToken)
    setUser(profile)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isAdmin: user?.role === 'admin',
      login,
      logout,
    }),
    [user, token, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
