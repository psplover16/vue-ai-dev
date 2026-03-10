# API Document

## Feature: User List

### getUsers
Source: local mock

Response:
```ts
type UserStatus = 'active' | 'inactive'

interface UserItem {
  id: number
  name: string
  email: string
  status: UserStatus
}

Supports:
fetch all users
filter by name keyword on frontend
