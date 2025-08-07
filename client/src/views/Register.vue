<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-100">
    <div class="bg-white p-8 rounded shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Đăng ký</h2>
      <form @submit.prevent="register">
        <div class="mb-4">
          <label class="block text-gray-700">Tên người dùng</label>
          <input
            type="text"
            v-model="username"
            class="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
            required
          />
        </div>
        <div class="mb-4">
          <label class="block text-gray-700">Email</label>
          <input
            type="email"
            v-model="email"
            class="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
            required
          />
        </div>
        <div class="mb-4">
          <label class="block text-gray-700">Mật khẩu</label>
          <input
            type="password"
            v-model="password"
            class="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
            required
          />
        </div>
        <button
          type="submit"
          class="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
        >
          Đăng ký
        </button>
      </form>
      <p class="text-sm text-center text-gray-600 mt-4">
        Đã có tài khoản?
        <router-link to="/login" class="text-blue-500 hover:underline">Đăng nhập</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const username = ref('')
const email = ref('')
const password = ref('')
const router = useRouter()

const register = async () => {
  try {
    const response = await axios.post('http://localhost:3000/api/register', {
      username: username.value,
      email: email.value,
      password: password.value,
    })

    console.log('Đăng ký thành công:', response.data)

    alert('Đăng ký thành công! Bạn có thể đăng nhập.')
    router.push('/login')
  } catch (error) {
    console.error('Lỗi đăng ký:', error)
    alert('Đăng ký thất bại. Vui lòng thử lại.')
  }
}
</script>
