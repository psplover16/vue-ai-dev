import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getUsers } from '../api/user'
import type { UserItem } from '../types/user'

export const useUserStore = defineStore('user', () => {
  const users = ref<UserItem[]>([])
  const keyword = ref('')
  const loading = ref(false)
  const error = ref('')

  const filteredUsers = computed(() => {
    const normalizedKeyword = keyword.value.trim().toLowerCase()

    if (!normalizedKeyword) {
      return users.value
    }

    return users.value.filter((user) =>
      user.name.toLowerCase().includes(normalizedKeyword)
    )
  })

  async function fetchUsers() {
    loading.value = true
    error.value = ''

    try {
      users.value = await getUsers()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load users.'
      users.value = []
    } finally {
      loading.value = false
    }
  }

  function setKeyword(value: string) {
    keyword.value = value
  }

  return {
    users,
    keyword,
    loading,
    error,
    filteredUsers,
    fetchUsers,
    setKeyword
  }
})
