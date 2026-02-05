export type UserRole = 'admin' | 'foreman'

export type AuthUser = {
  id: string
  name: string
  role: UserRole
  email: string
}

export type Session = {
  token: string
  user: AuthUser
}
