<template>
  <div class="row g-4 mb-40 filter-menu-active">
    <!-- Debug info -->
    <div v-if="categories.length === 0" class="col-12 text-center">
      <p>Loading categories... ({{ categories.length }} items)</p>
    </div>
    
    <div 
      v-for="category in categories" 
      :key="category.MADM || category.id"
      class="col-xl-2 col-lg-3 col-md-4 col-6"
      :data-filter="`.${category.TENDM?.toLowerCase().replace(/\s+/g, '-')}`"
    >
      <div 
        class="categorie-style1 wow animate__fadeInUp" 
        :class="{ active: selectedCategory === category.MADM }"
        @click="selectCategory(category)"
        data-wow-delay="0.30s"
      >
        <img 
          :src="getCategoryImage(category)" 
          :alt="category.TENDM || 'category image'"
          @error="handleImageError"
        >
        <h4 class="categorie-title">{{ category.TENDM || 'Unknown' }}</h4>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getCategory } from '@/api/category'

const categories = ref([])
const selectedCategory = ref(null)

// Lấy danh sách categories từ API
const fetchCategories = async () => {
  try {
    const response = await getCategory()
    
    console.log('Categories API Response:', response)
    console.log('Response type:', typeof response)
    console.log('Response keys:', response ? Object.keys(response) : 'null')

    // Xử lý nhiều trường hợp response khác nhau
    if (response?.code === 200) {
      categories.value = response.data.data || response.data || []
    } else if (response?.data) {
      // Nếu response.data là array
      if (Array.isArray(response.data)) {
        categories.value = response.data
      } else if (response.data.data) {
        categories.value = response.data.data
      } else {
        categories.value = []
      }
    } else if (Array.isArray(response)) {
      categories.value = response
    } else {
      categories.value = []
    }
    
    console.log('Parsed Categories:', categories.value)
    console.log('Categories count:', categories.value.length)
  } catch (error) {
    console.error('Error fetching categories:', error)
    categories.value = []
  }
}

// Lấy hình ảnh category - sử dụng đường dẫn tương đối
const getCategoryImage = (category) => {
  console.log('Getting image for category:', category)
  
  // Nếu API trả về URL ảnh
  if (category.URLHINHANH || category.IMAGE || category.image) {
    return category.URLHINHANH || category.IMAGE || category.image
  }
  
  // Fallback về ảnh mặc định - sử dụng đường dẫn tương đối từ public
  const defaultImages = {
    1: '/src/assets/img/categoris/catigori-1-1.png',
    2: '/src/assets/img/categoris/catigori-1-2.png',
    3: '/src/assets/img/categoris/catigori-1-3.png',
    4: '/src/assets/img/categoris/catigori-1-4.png',
    5: '/src/assets/img/categoris/catigori-1-5.png',
    6: '/src/assets/img/categoris/catigori-1-6.png',
  }
  
  return defaultImages[category.MADM] || '/src/assets/img/categoris/catigori-1-1.png'
}

// Xử lý lỗi ảnh
const handleImageError = (e) => {
  console.log('Image error:', e.target.src)
  e.target.src = '/src/assets/img/categoris/catigori-1-1.png'
}

// Xử lý khi click vào category
const selectCategory = (category) => {
  selectedCategory.value = category.MADM
  console.log('Selected category:', category)
  
  // Emit event để component cha có thể lọc sách theo category
  emit('category-selected', category)
}

// Emit để gửi event lên component cha
const emit = defineEmits(['category-selected'])

onMounted(() => {
  console.log('CategoryGrid mounted, fetching categories...')
  fetchCategories()
})
</script>

<style scoped>
.categorie-style1 {
  cursor: pointer;
  transition: all 0.3s ease;
}

.categorie-style1:hover {
  transform: translateY(-5px);
}

.categorie-style1.active {
  background-color: #f0f0f0;
  border-radius: 8px;
}

.categorie-title {
  text-transform: capitalize;
  margin-top: 10px;
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
}

.categorie-style1 img {
  width: 100%;
  height: auto;
  max-width: 80px;
  margin: 0 auto;
  display: block;
}
</style>
