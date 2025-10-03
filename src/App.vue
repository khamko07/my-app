<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import useAuth from './composables/useAuth'

const router = useRouter()
const { logout, currentUser } = useAuth()
const user = ref(currentUser())

const doLogout = () => {
  logout()
  user.value = null
  router.push('/login')
}
</script>

<template>
  <header class="top">
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/login">Login</router-link>
      <router-link to="/register">Register</router-link>
      <span v-if="user">Welcome, {{ user.name }}</span>
      <button v-if="user" @click="doLogout">Logout</button>
    </nav>
  </header>

  <main>
    <router-view />
  </main>
</template>

<style scoped>
.top {
  padding: 1rem;
  border-bottom: 1px solid #eee;
}
nav a {
  margin-right: 1rem;
}
</style>
