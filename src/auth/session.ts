import { createContext, useContext } from 'react'

export interface Session {
  email: string
  phone: string
  username: string
}

export interface SessionContextValue {
  session: Session
  updateSession: (patch: Partial<Session>) => void
}

export const EMPTY_SESSION: Session = { email: '', phone: '', username: '' }

export const SessionContext = createContext<SessionContextValue | null>(null)

export function useSession(): SessionContextValue {
  const value = useContext(SessionContext)
  if (!value) throw new Error('useSession must be used inside <SessionProvider>')
  return value
}
