import type { Session, UserRole } from '../types/auth'

const SESSION_KEY = 'equptrack_session'

export function getSession(): Session | null {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as Session
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export function setSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY)
}

export function isAuthenticated(): boolean {
  return Boolean(getSession()?.token)
}

export function getCurrentRole(): UserRole | null {
  return getSession()?.user.role ?? null
}
