import users from '../mock/user'
import type { UserItem } from '../types/user'

export async function getUsers(): Promise<UserItem[]> {
  return Promise.resolve(users)
}
