<template>
  <div class="min-h-screen bg-gray-900">
    <!-- Header -->
    <header class="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo & Group Info -->
          <div class="flex items-center space-x-4">
            <h1 class="text-xl font-bold text-white">Chợ Đồ Cũ Online - Mua Bán Tất Cả</h1>
          </div>
          
          <!-- Right side -->
          <div class="flex items-center space-x-4">
            <!-- User Profile -->
            <div class="flex items-center space-x-3">
              <img src="https://via.placeholder.com/32" alt="Avatar" class="w-8 h-8 rounded-full">
              <span class="hidden md:block font-medium text-white">Keishy</span>
            </div>
            
            <!-- Logout -->
            <button @click="logout" class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Navigation Tabs -->
    <div class="bg-gray-800 border-b border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="flex space-x-8">
          <a href="#" @click="currentView = 'posts'" :class="[
            'border-b-2 py-4 px-1 text-sm font-medium',
            currentView === 'posts' 
              ? 'border-blue-500 text-blue-400' 
              : 'border-transparent text-gray-400 hover:text-white'
          ]">Bán hàng</a>
          <a href="#" @click="currentView = 'trash'" :class="[
            'border-b-2 py-4 px-1 text-sm font-medium',
            currentView === 'trash' 
              ? 'border-blue-500 text-blue-400' 
              : 'border-transparent text-gray-400 hover:text-white'
          ]">🗑️ Thùng rác</a>
          <a href="#" class="border-b-2 border-transparent text-gray-400 hover:text-white py-4 px-1 text-sm font-medium">Tìm mua</a>
          <a href="#" class="border-b-2 border-transparent text-gray-400 hover:text-white py-4 px-1 text-sm font-medium">Thành viên</a>
          <a href="#" class="border-b-2 border-transparent text-gray-400 hover:text-white py-4 px-1 text-sm font-medium">Hình ảnh</a>
        </nav>
      </div>
    </div>

    <!-- Filter Categories - Only show in posts view -->
    <div v-if="currentView === 'posts'" class="bg-gray-800 border-b border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-4 py-3 overflow-x-auto">
          <button 
            v-for="category in categories" 
            :key="category.id"
            @click="selectedCategory = category.id"
            :class="[
              'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
              selectedCategory === category.id 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            ]"
          >
            {{ category.name }}
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content - Centered Feed -->
    <div class="max-w-2xl mx-auto px-4 py-6">
      <!-- Create Post Button - Only show in posts view -->
      <div v-if="currentView === 'posts'" class="bg-gray-800 rounded-lg p-6 mb-6">
        <button 
          @click="showCreatePost = !showCreatePost" 
          class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors"
        >
          {{ showCreatePost ? 'Ẩn tạo bài đăng' : 'Tạo bài đăng' }}
        </button>
        
        <!-- Create Post Form - Expandable -->
        <div v-if="showCreatePost" class="mt-6 space-y-4">
          <!-- User Info -->
          <div class="flex items-center space-x-3">
            <img src="https://via.placeholder.com/40" alt="Avatar" class="w-10 h-10 rounded-full">
            <div>
              <p class="font-medium text-white">Keishy</p>
              <select v-model="postPrivacy" class="text-sm bg-gray-700 text-gray-300 rounded px-2 py-1">
                <option value="public">🌐 Công khai</option>
                <option value="friends">👥 Bạn bè</option>
                <option value="private">🔒 Chỉ mình tôi</option>
              </select>
            </div>
          </div>

          <!-- Post Content -->
          <textarea 
            v-model="postContent"
            placeholder="Bạn muốn bán gì hôm nay?"
            class="w-full bg-gray-700 text-white rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="4"
          ></textarea>

          <!-- Category Selection -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Danh mục</label>
            <select v-model="postCategory" class="w-full bg-gray-700 text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Chọn danh mục</option>
              <option v-for="category in categories.slice(1)" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
          </div>

          <!-- Price Input -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Giá bán</label>
            <div class="flex items-center space-x-2">
              <input 
                v-model="postPrice"
                type="text"
                placeholder="VD: 500.000"
                class="flex-1 bg-gray-700 text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
              <span class="text-gray-300">VNĐ</span>
            </div>
          </div>

          <!-- Tags Input -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Tags (cách nhau bằng dấu phẩy)</label>
            <input 
              v-model="postTags"
              type="text"
              placeholder="VD: #HCM, #laptop, #dell"
              class="w-full bg-gray-700 text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
          </div>

          <!-- Image Upload -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Hình ảnh</label>
            <div class="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
              <input type="file" @change="handleImageUpload" accept="image/*" class="hidden" ref="fileInput">
              <button @click="$refs.fileInput.click()" class="text-blue-400 hover:text-blue-300">
                📷 Thêm ảnh sản phẩm
              </button>
              <div v-if="selectedImage" class="mt-2">
                <img :src="selectedImage" alt="Preview" class="w-full h-32 object-cover rounded">
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex items-center justify-between pt-4 border-t border-gray-700">
            <div class="flex items-center space-x-4">
              <button @click="$refs.fileInput.click()" class="flex items-center space-x-2 text-gray-400 hover:text-white">
                <span>📷</span>
                <span>Ảnh</span>
              </button>
              <button class="flex items-center space-x-2 text-gray-400 hover:text-white">
                <span>📍</span>
                <span>Vị trí</span>
              </button>
              <button class="flex items-center space-x-2 text-gray-400 hover:text-white">
                <span>😊</span>
                <span>Cảm xúc</span>
              </button>
            </div>
            <button 
              @click="createPost"
              :disabled="!postContent.trim()"
              :class="[
                'px-6 py-2 rounded-lg font-medium',
                postContent.trim() 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              ]"
            >
              Đăng bài
            </button>
          </div>
        </div>
      </div>

      <!-- Trash View Header -->
      <div v-if="currentView === 'trash'" class="mb-6">
        <div class="bg-gray-800 rounded-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-bold text-white">🗑️ Thùng rác</h2>
            <button 
              v-if="trashedPosts.length > 0"
              @click="emptyTrash"
              class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Xóa tất cả
            </button>
          </div>
          <p class="text-gray-400">{{ trashedPosts.length }} bài đăng trong thùng rác</p>
        </div>
      </div>

      <!-- Posts Feed -->
      <div class="space-y-6">
        <div v-for="post in currentView === 'posts' ? filteredPosts : trashedPosts" :key="post.id" class="bg-gray-800 rounded-lg overflow-hidden">
          <!-- Post Header -->
          <div class="p-6 pb-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <img :src="post.avatar" alt="Avatar" class="w-12 h-12 rounded-full">
                <div>
                  <h4 class="font-semibold text-white">{{ post.author }}</h4>
                  <div class="flex items-center space-x-1 text-sm text-gray-400">
                    <span>{{ post.time }}</span>
                    <span>•</span>
                    <span>🌐</span>
                    <span v-if="currentView === 'trash'" class="text-red-400">• Đã xóa</span>
                  </div>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <!-- Trash view buttons -->
                <template v-if="currentView === 'trash'">
                  <button 
                    @click="restorePost(post.id)"
                    class="text-gray-400 hover:text-green-400 p-2 rounded-full hover:bg-gray-700"
                    title="Khôi phục bài đăng"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/>
                    </svg>
                  </button>
                  <button 
                    @click="permanentDelete(post.id)"
                    class="text-gray-400 hover:text-red-400 p-2 rounded-full hover:bg-gray-700"
                    title="Xóa vĩnh viễn"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                  </button>
                </template>
                <!-- Posts view buttons -->
                <template v-else>
                  <button 
                    v-if="post.author === 'Keishy'" 
                    @click="deletePost(post.id)"
                    class="text-gray-400 hover:text-red-400 p-2 rounded-full hover:bg-gray-700"
                    title="Xóa bài đăng"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </template>
                <button class="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Post Content -->
          <div class="px-6 pb-4">
            <div class="mb-4">
              <span v-for="tag in post.tags" :key="tag" class="text-blue-400 mr-2">{{ tag }}</span>
            </div>
            <p class="text-gray-200 leading-relaxed">{{ post.content }}</p>
            <div v-if="post.price" class="mt-3">
              <span class="text-green-400 font-bold text-lg">{{ post.price }}</span>
            </div>
          </div>

          <!-- Post Image -->
          <div v-if="post.image" class="px-6 pb-4">
            <img :src="post.image" alt="Product" class="w-full rounded-lg">
          </div>

          <!-- Post Actions -->
          <div class="px-6 py-4 border-t border-gray-700">
            <div class="flex items-center justify-between text-gray-400">
              <button class="flex items-center space-x-2 hover:text-red-400 transition-colors">
                <span>❤️</span>
                <span class="font-medium">Thích</span>
              </button>
              
              <button class="flex items-center space-x-2 hover:text-blue-400 transition-colors">
                <span>💬</span>
                <span class="font-medium">Bình luận</span>
              </button>
              
              <button class="flex items-center space-x-2 hover:text-green-400 transition-colors">
                <span>📞</span>
                <span class="font-medium">Liên hệ</span>
              </button>
              
              <button class="flex items-center space-x-2 hover:text-blue-400 transition-colors">
                <span>📤</span>
                <span class="font-medium">Chia sẻ</span>
              </button>
            </div>
          </div>

          <!-- Comment Section -->
          <div class="px-6 pb-4 border-t border-gray-700">
            <div class="flex items-center space-x-3 mt-4">
              <img src="https://via.placeholder.com/32" alt="Avatar" class="w-8 h-8 rounded-full">
              <div class="flex-1 flex items-center space-x-2">
                <input 
                  type="text" 
                  placeholder="Viết bình luận..."
                  class="flex-1 bg-gray-700 text-white rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                >
                <button class="text-gray-400 hover:text-white p-2">
                  <span>😊</span>
                </button>
                <button class="text-gray-400 hover:text-white p-2">
                  <span>📷</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showCreatePost = ref(false)
const selectedCategory = ref('all')
const currentView = ref('posts') // 'posts' or 'trash'

// Create post form data
const postContent = ref('')
const postCategory = ref('')
const postPrice = ref('')
const postTags = ref('')
const postPrivacy = ref('public')
const selectedImage = ref(null)

// Trashed posts storage
const trashedPosts = ref([])

// Categories for filtering
const categories = ref([
  { id: 'all', name: 'Tất cả' },
  { id: 'electronics', name: 'Điện tử' },
  { id: 'fashion', name: 'Thời trang' },
  { id: 'furniture', name: 'Nội thất' },
  { id: 'books', name: 'Sách vở' },
  { id: 'sports', name: 'Thể thao' },
  { id: 'vehicles', name: 'Xe cộ' },
  { id: 'appliances', name: 'Gia dụng' },
  { id: 'toys', name: 'Đồ chơi' },
  { id: 'beauty', name: 'Làm đẹp' },
  { id: 'music', name: 'Nhạc cụ' },
  { id: 'others', name: 'Khác' }
])

// Sample data với đa dạng sản phẩm
const posts = ref([
  {
    id: 1,
    author: 'Huỳnh Hiếu',
    avatar: 'https://via.placeholder.com/48',
    time: '1h',
    category: 'electronics',
    tags: ['#HCM', '#Laptop', '#Dell', '#bán'],
    content: 'Bán laptop Dell Inspiron 15 3000, i5-8250U, 8GB RAM, 256GB SSD. Máy còn mới 85%, pin tốt.',
    price: '8.500.000đ',
    image: 'https://via.placeholder.com/600x400',
    likes: 25,
    comments: 12
  },
  {
    id: 2,
    author: 'Minh Anh',
    avatar: 'https://via.placeholder.com/48',
    time: '2h',
    category: 'fashion',
    tags: ['#HN', '#Áo', '#Zara', '#nữ'],
    content: 'Thanh lý tủ đồ - Áo blazer Zara size M, mặc 2-3 lần. Màu đen basic, phù hợp đi làm.',
    price: '350.000đ',
    image: 'https://via.placeholder.com/600x400',
    likes: 18,
    comments: 8
  },
  {
    id: 3,
    author: 'Tuấn Kiệt',
    avatar: 'https://via.placeholder.com/48',
    time: '3h',
    category: 'furniture',
    tags: ['#TPHCM', '#Bàn', '#Gỗ', '#văn_phòng'],
    content: 'Bán bàn làm việc gỗ tự nhiên 1m2x60cm, còn rất đẹp. Tặng kèm ghế xoay.',
    price: '1.200.000đ (có TL)',
    image: 'https://via.placeholder.com/600x400',
    likes: 15,
    comments: 5
  }
])

// Computed property for filtered posts
const filteredPosts = computed(() => {
  if (selectedCategory.value === 'all') {
    return posts.value
  }
  return posts.value.filter(post => post.category === selectedCategory.value)
})

const handleImageUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      selectedImage.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const createPost = () => {
  if (!postContent.value.trim()) return

  const newPost = {
    id: posts.value.length + 1,
    author: 'Keishy',
    avatar: 'https://via.placeholder.com/48',
    time: 'Vừa xong',
    category: postCategory.value || 'others',
    tags: postTags.value.split(',').map(tag => tag.trim()).filter(tag => tag),
    content: postContent.value,
    price: postPrice.value ? `${postPrice.value}đ` : null,
    image: selectedImage.value,
    likes: 0,
    comments: 0
  }

  posts.value.unshift(newPost)
  
  // Reset form
  postContent.value = ''
  postCategory.value = ''
  postPrice.value = ''
  postTags.value = ''
  selectedImage.value = null
  showCreatePost.value = false
}

const deletePost = (postId) => {
  if (confirm('Bạn có chắc chắn muốn xóa bài đăng này?')) {
    const index = posts.value.findIndex(post => post.id === postId)
    if (index !== -1) {
      const deletedPost = posts.value.splice(index, 1)[0]
      trashedPosts.value.unshift(deletedPost)
    }
  }
}

const restorePost = (postId) => {
  if (confirm('Khôi phục bài đăng này?')) {
    const index = trashedPosts.value.findIndex(post => post.id === postId)
    if (index !== -1) {
      const restoredPost = trashedPosts.value.splice(index, 1)[0]
      posts.value.unshift(restoredPost)
    }
  }
}

const permanentDelete = (postId) => {
  if (confirm('Xóa vĩnh viễn bài đăng này? Hành động này không thể hoàn tác!')) {
    const index = trashedPosts.value.findIndex(post => post.id === postId)
    if (index !== -1) {
      trashedPosts.value.splice(index, 1)
    }
  }
}

const emptyTrash = () => {
  if (confirm('Xóa tất cả bài đăng trong thùng rác? Hành động này không thể hoàn tác!')) {
    trashedPosts.value = []
  }
}

const logout = () => {
  localStorage.removeItem('token')
  alert('Đăng xuất thành công!')
  router.push('/login')
}
</script>