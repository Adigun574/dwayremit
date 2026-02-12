<script setup>

import { ref, computed } from "vue";
import { useUsers } from "../composables/useUsers";

const { users, loading, error, adminCount, loadUsers } = useUsers();

const search = ref("");

const filteredUsers = computed(() => {
  const term = search.value.toLowerCase();
  if (!term) return users.value;
  return users.value.filter((u) => u.name.toLowerCase().includes(term));
});
</script>

<template>
  <div class="user-list">
    <div class="header">
      <h2>Users</h2>
      <span class="badge">Admins: {{ adminCount }}</span>
    </div>

    <input
      v-model="search"
      type="text"
      placeholder="Search by name…"
      class="search-input"
    />

    <p v-if="loading" class="status">Loading users…</p>

    <div v-else-if="error" class="status error">
      <p>{{ error }}</p>
      <button @click="loadUsers">Retry</button>
    </div>

    <table v-else-if="filteredUsers.length">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in filteredUsers" :key="user.id">
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.role }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else class="status">No users found.</p>
  </div>
</template>

<style scoped>
.user-list {
  max-width: 700px;
  margin: 0 auto;
}
.header {
  display: flex;
  align-items: center;
  gap: 12px;
}
.badge {
  background: #3b82f6;
  color: #fff;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.85rem;
}
.search-input {
  width: 100%;
  padding: 8px 12px;
  margin-bottom: 16px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
  box-sizing: border-box;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  text-align: left;
  padding: 10px 12px;
  border-bottom: 1px solid #e5e7eb;
}
th {
  font-weight: 600;
  background: #f9fafb;
}
.status {
  color: #6b7280;
}
.error {
  color: #dc2626;
}
.error button {
  margin-top: 8px;
  cursor: pointer;
}
</style>
