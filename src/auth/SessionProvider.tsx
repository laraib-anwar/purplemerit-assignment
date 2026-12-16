import { useMemo, useState, type ReactNode } from 'react'
import { EMPTY_SESSION, SessionContext, type SessionContextValue } from './session'

/** Holds what the visitor has entered so later steps can show it back to them. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState(EMPTY_SESSION)

  const value = useMemo<SessionContextValue>(
    () => ({
      session,
      updateSession: (patch) => setSession((current) => ({ ...current, ...patch })),
    }),
    [session],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}
