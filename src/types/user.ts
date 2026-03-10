export type UserStatus = 'active' | 'inactive'

export interface UserItem {
  id: number
  name: string
  email: string
  status: UserStatus
}