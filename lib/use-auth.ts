'use client'

import { useEffect, useState } from 'react'

interface User {
  id: string
  name: string
  email: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get user from localStorage
    const storedSession = localStorage.getItem('khmer_session')
    if (storedSession) {
      try {
        const session = JSON.parse(storedSession)
        setUser({
          id: session.id,
          name: session.name,
          email: session.email,
        })
      } catch (error) {
        setUser(null)
      }
    }
    setLoading(false)
  }, [])

  const logout = () => {
    localStorage.removeItem('khmer_session')
    setUser(null)
  }

  return { user, loading, logout }
}
