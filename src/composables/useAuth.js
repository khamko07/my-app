import { ref } from 'vue'

// Very small in-memory auth for demo purposes.
const user = ref(null)
const users = ref([]) // store registered users in-memory

export default function useAuth() {
  const register = async ({ name, email, password }) => {
    // simple duplicate check
    const exists = users.value.find(u => u.email === email)
    if (exists) return false
    users.value.push({ name, email, password })
    return true
  }

  const login = async ({ email, password }) => {
    const found = users.value.find(u => u.email === email && u.password === password)
    if (found) {
      user.value = { name: found.name, email: found.email }
      return true
    }
    return false
  }

  const logout = () => {
    user.value = null
  }

  const currentUser = () => user.value

  return { register, login, logout, currentUser }
}
