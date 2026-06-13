'use client'

// Mock auth service for development - stores users in localStorage
interface User {
  id: string
  name: string
  email: string
  password: string
}

const STORAGE_KEY = 'khmer_users'
const SESSION_KEY = 'khmer_session'

function getUsers(): User[] {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

function saveUsers(users: User[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

function getSession(): User | null {
  if (typeof window === 'undefined') return null
  const stored = localStorage.getItem(SESSION_KEY)
  return stored ? JSON.parse(stored) : null
}

function saveSession(user: User): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

function clearSession(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(SESSION_KEY)
}

export const mockAuthClient = {
  signUp: {
    email: async ({ email, password, name }: { email: string; password: string; name: string }) => {
      try {
        const users = getUsers()
        
        // Check if user exists
        if (users.some((u) => u.email === email)) {
          return { error: { message: 'User already exists' } }
        }

        // Create new user
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          email,
          password, // In production, this would be hashed
        }

        users.push(newUser)
        saveUsers(users)
        saveSession(newUser)

        return { data: { user: newUser }, error: null }
      } catch (error) {
        return { error: { message: 'Sign up failed' } }
      }
    },
  },
  signIn: {
    email: async ({ email, password }: { email: string; password: string }) => {
      try {
        const users = getUsers()
        const user = users.find((u) => u.email === email && u.password === password)

        if (!user) {
          return { error: { message: 'Invalid email or password' } }
        }

        saveSession(user)
        return { data: { user }, error: null }
      } catch (error) {
        return { error: { message: 'Sign in failed' } }
      }
    },
  },
  signOut: async () => {
    try {
      clearSession()
      return { error: null }
    } catch (error) {
      return { error: { message: 'Sign out failed' } }
    }
  },
  getSession: async () => {
    try {
      const user = getSession()
      return { data: { session: user ? { user } : null }, error: null }
    } catch (error) {
      return { data: { session: null }, error: { message: 'Failed to get session' } }
    }
  },
}
