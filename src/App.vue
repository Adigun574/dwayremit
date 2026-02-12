<script setup>

</script>

<template>
  <div id="app-shell">
    <nav>
      <router-link to="/">User List</router-link>
      <router-link to="/create">Create User</router-link>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style scoped>
#app-shell {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px 16px;
  font-family: system-ui, sans-serif;
}
nav {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}
nav a {
  text-decoration: none;
  color: #3b82f6;
  font-weight: 600;
}
nav a.router-link-active {
  color: #1d4ed8;
  border-bottom: 2px solid #1d4ed8;
}
</style>
