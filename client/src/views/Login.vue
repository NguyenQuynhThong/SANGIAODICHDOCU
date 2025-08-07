<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-100">
    <div class="bg-white p-8 rounded shadow-md w-full max-w-sm">
      <h2 class="text-2xl font-bold mb-6 text-center">Đăng nhập</h2>
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label class="block mb-1">Email</label>
          <input v-model="email" type="email" class="w-full border px-3 py-2 rounded" required />
        </div>
        <div class="mb-4">
          <label class="block mb-1">Mật khẩu</label>
          <input v-model="password" type="password" class="w-full border px-3 py-2 rounded" required />
        </div>
        <button
          type="submit"
          class="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Đăng nhập
        </button>
      </form>
      <p class="text-red-500 mt-4 text-center" v-if="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

const handleLogin = async () => {
  try {
    const res = await axios.get(`http://localhost:3001/users?email=${email.value}&password=${password.value}`)

    if (res.data.length > 0) {
      localStorage.setItem('token', 'fake-token')
      router.push('/home')
    } else {
      error.value = 'Sai email hoặc mật khẩu.'
    }
  } catch (err) {
    error.value = 'Lỗi kết nối đến server.'
    console.error(err)
  }
}
</script>
