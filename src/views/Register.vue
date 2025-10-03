<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import useAuth from '../composables/useAuth'

const router = useRouter()
const { register } = useAuth()

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')

const onSubmit = async () => {
  error.value = ''
  const ok = await register({ name: name.value, email: email.value, password: password.value })
  if (ok) {
    router.push('/login')
  } else {
    error.value = 'Registration failed (email may be taken)'
  }
}
</script>

<template>
  <div class="auth">
    <h2>Register</h2>
    <form @submit.prevent="onSubmit">
      <label>
        Name
        <input v-model="name" type="text" required />
      </label>
      <label>
        Email
        <input v-model="email" type="email" required />
      </label>
      <label>
        Password
        <input v-model="password" type="password" required minlength="6" />
      </label>
      <button type="submit">Register</button>
    </form>
    <p class="error" v-if="error">{{ error }}</p>
    <p>
      Already have an account? <router-link to="/login">Login</router-link>
    </p>
  </div>
</template>

<style scoped>
.auth {
  max-width: 420px;
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #eee;
  border-radius: 8px;
}
label {
  display: block;
  margin-bottom: 0.75rem;
}
input {
  width: 100%;
  padding: 0.5rem;
  margin-top: 0.25rem;
}
button {
  margin-top: 0.75rem;
}
.error {
  color: red;
}
</style>
