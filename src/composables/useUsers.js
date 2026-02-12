import { ref, computed } from "vue";
import { fetchUsers, createUser } from "../api/mockUsers";

const users = ref([]);
const loading = ref(false);
const error = ref(null);

const adminCount = computed(
  () => users.value.filter((u) => u.role === "Admin").length
);

let fetched = false;

export function useUsers() {
  async function loadUsers() {
    loading.value = true;
    error.value = null;
    try {
      users.value = await fetchUsers();
    } catch (err) {
      error.value = err.message || "Failed to load users.";
    } finally {
      loading.value = false;
    }
  }

  async function addUser(payload) {
    const tempId = Date.now();
    const optimistic = { id: tempId, ...payload };
    users.value.push(optimistic);

    try {
      const saved = await createUser(payload);
      const idx = users.value.findIndex((u) => u.id === tempId);
      if (idx !== -1) users.value.splice(idx, 1, saved);
    } catch (err) {
      users.value = users.value.filter((u) => u.id !== tempId);
      throw err;
    }
  }

  if (!fetched) {
    fetched = true;
    loadUsers();
  }

  return { users, loading, error, adminCount, loadUsers, addUser };
}
