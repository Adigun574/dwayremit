<script setup>

import { reactive, ref } from "vue";
import { useUsers } from "../composables/useUsers";

const { addUser } = useUsers();

const ROLES = ["Admin", "Editor", "Viewer"];

const form = reactive({ name: "", email: "", role: "Viewer" });
const errors = reactive({ name: "", email: "", role: "" });
const apiError = ref("");
const submitting = ref(false);
const success = ref(false);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate() {
  let valid = true;

  errors.name = form.name.trim() ? "" : "Name is required.";
  if (errors.name) valid = false;

  if (!form.email.trim()) {
    errors.email = "Email is required.";
    valid = false;
  } else if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
    valid = false;
  } else {
    errors.email = "";
  }

  errors.role = ROLES.includes(form.role) ? "" : "Select a valid role.";
  if (errors.role) valid = false;

  return valid;
}

function resetForm() {
  form.name = "";
  form.email = "";
  form.role = "Viewer";
  errors.name = "";
  errors.email = "";
  errors.role = "";
  apiError.value = "";
}

async function onSubmit() {
  success.value = false;
  apiError.value = "";

  if (!validate()) return;

  submitting.value = true;
  try {
    await addUser({
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
    });
    success.value = true;
    resetForm();
  } catch (err) {
    apiError.value = err.message || "Something went wrong.";
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="create-user">
    <h2>Create User</h2>

    <p v-if="success" class="msg success">User created successfully!</p>
    <p v-if="apiError" class="msg error">{{ apiError }}</p>

    <form @submit.prevent="onSubmit" novalidate>
      <!-- Name field -->
      <div class="field">
        <label for="name">Name</label>
        <input id="name" v-model="form.name" type="text" />
        <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
      </div>

      <!-- Email field -->
      <div class="field">
        <label for="email">Email</label>
        <input id="email" v-model="form.email" type="email" />
        <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
      </div>

      <!-- Role select -->
      <div class="field">
        <label for="role">Role</label>
        <select id="role" v-model="form.role">
          <option v-for="r in ROLES" :key="r" :value="r">{{ r }}</option>
        </select>
        <span v-if="errors.role" class="field-error">{{ errors.role }}</span>
      </div>

      <button type="submit" :disabled="submitting">
        {{ submitting ? "Creating…" : "Create User" }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.create-user {
  max-width: 480px;
  margin: 0 auto;
}
.field {
  display: flex;
  flex-direction: column;
  margin-bottom: 14px;
}
.field label {
  margin-bottom: 4px;
  font-weight: 600;
}
.field input,
.field select {
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
}
.field-error {
  color: #dc2626;
  font-size: 0.85rem;
  margin-top: 4px;
}
button {
  padding: 10px 20px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.msg {
  padding: 10px;
  border-radius: 6px;
  margin-bottom: 12px;
}
.success {
  background: #d1fae5;
  color: #065f46;
}
.error {
  background: #fee2e2;
  color: #991b1b;
}
</style>
