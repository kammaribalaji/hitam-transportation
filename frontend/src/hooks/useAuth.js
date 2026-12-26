import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error(
      'useAuth used outside AuthProvider. Make sure App.jsx wraps the app with <AuthProvider>.'
    )
  }
  return ctx
}
