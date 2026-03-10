<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '../stores/user'

const userStore = useUserStore()
const { keyword, loading, error, filteredUsers } = storeToRefs(userStore)
const searchInput = ref(keyword.value)

function handleSearch() {
  userStore.setKeyword(searchInput.value)
}

onMounted(() => {
  userStore.fetchUsers()
})
</script>

<template>
  <main class="user-list-page">
    <section class="user-list-card">
      <header class="page-header">
        <div>
          <p class="page-eyebrow">Member Directory</p>
          <h1>會員列表</h1>
        </div>
        <button type="button" class="primary-button">新增</button>
      </header>

      <form class="search-panel" @submit.prevent="handleSearch">
        <label class="search-field">
          <span>Name</span>
          <input
            v-model="searchInput"
            type="text"
            name="name"
            placeholder="輸入會員名稱"
          />
        </label>
        <button type="submit" class="secondary-button">查詢</button>
      </form>

      <p v-if="error" class="feedback-message error-message">{{ error }}</p>
      <p v-else-if="loading" class="feedback-message">資料載入中...</p>

      <div v-else class="table-wrapper">
        <table v-if="filteredUsers.length" class="user-table">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user.id">
              <td>{{ user.id }}</td>
              <td>{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td>
                <span
                  class="status-badge"
                  :class="`status-${user.status}`"
                >
                  {{ user.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-else class="empty-state">
          查無符合條件的會員資料。
        </div>
      </div>
    </section>
  </main>
</template>
