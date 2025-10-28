<template>
  <section class="romance-layout1 space-top">
    <div class="container space-bottom position-relative">
      <div class="title-area2 animation-style1 title-anime">
        <h2 class="sec-title title-anime__title">
          {{ title }}
        </h2>
        <a class="vs-btn wow animate__flipInX" data-wow-delay="0.70s" :href="viewMoreLink">View More</a>
      </div>
      
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Đang tải...</span>
        </div>
      </div>
      
      <!-- No Books -->
      <div v-else-if="books.length === 0" class="text-center py-5">
        <p class="text-muted">Không có sách trong danh mục này</p>
      </div>
      
      <!-- Books Grid -->
      <div v-else class="row g-4">
        <div 
          v-for="(book, index) in displayBooks" 
          :key="book.MASACH"
          class="col-xl-2 col-md-4 col-sm-6"
        >
          <div 
            class="product-style1 wow animate__fadeInUp" 
            :data-wow-delay="`0.${30 + index * 10}s`"
          >
            <div class="product-img">
              <img 
                :src="getBookImage(book)"
                :alt="book.TENSACH"
                @error="handleImageError"
              >
              <div class="product-btns">
                <a href="#" class="icon-btn wishlist" @click.prevent="toggleWishlist(book)" :class="{ active: isWished(book.MASACH) }" :title="isWished(book.MASACH) ? 'Bỏ yêu thích' : 'Thêm yêu thích'">
                  <i :class="isWished(book.MASACH) ? 'fas fa-heart' : 'far fa-heart'"></i>
                </a>
                <a href="#" class="icon-btn cart" @click.prevent="handleAddToCart(book)">
                  <i class="fa-solid fa-basket-shopping"></i>
                </a>
              </div>
              <ul class="post-box" v-if="book.ISHOT || book.DISCOUNT">
                <li v-if="book.ISHOT">Hot</li>
                <li v-if="book.DISCOUNT">-{{ book.DISCOUNT }}%</li>
              </ul>
            </div>
            <div class="product-content">
              <div class="product-rating">
                <span class="star"><i class="fas fa-star"></i> (4.5)</span>
                <ul class="price-list">
                  <li v-if="book.GIAGOC && book.GIAGOC > book.GIATIEN">
                    <del>{{ formatPrice(book.GIAGOC) }}</del>
                  </li>
                  <li>{{ formatPrice(book.GIATIEN) }}</li>
                </ul>
              </div>
              <span class="product-author">
                <strong>By:</strong> {{ book.TACGIA || 'Unknown' }}
              </span>
              <h2 class="product-title">
                <a href="#" @click.prevent="viewDetail(book)">{{ book.TENSACH }}</a>
              </h2>
            </div>
          </div>
        </div>
      </div>
      <span class="border-line"></span>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { listBook } from '@/api/book'
import { addToCart } from '@/api/cart'
import { toggleWishlist as toggleWishlistApi, getWishlistIds } from '@/api/wishlist'
import { on as onEvent } from '@/utils/eventBus'
import { ElNotification } from 'element-plus'

const router = useRouter()

// Props
const props = defineProps({
  categoryId: {
    type: Number,
    required: true
  },
  title: {
    type: String,
    default: 'Best Selling Books'
  },
  limit: {
    type: Number,
    default: 6
  },
  viewMoreLink: {
    type: String,
    default: '/home/books'
  }
})

const loading = ref(false)
const books = ref([])

// Computed: Lấy danh sách sách và giới hạn số lượng
const displayBooks = computed(() => {
  if (!books.value || books.value.length === 0) {
    return []
  }
  return books.value.slice(0, props.limit)
})

// Lấy danh sách sách theo category (tương tự logic trong category.vue)
const fetchBooks = async () => {
  loading.value = true
  console.log('=== Fetching books for category ID:', props.categoryId, '===')
  
  try {
    const params = {
      MADANHMUC: props.categoryId,
      page: 1,
      per_page: 100, // Lấy nhiều để có đủ data
    }

    console.log('API params:', params)
    const response = await listBook(params)

    console.log('Books API Response for category', props.categoryId, ':', response)

    // Xử lý response
    let allBooks = []
    if (response?.data) {
      allBooks = Array.isArray(response.data) ? response.data : []
    } else if (Array.isArray(response)) {
      allBooks = response
    } else {
      allBooks = []
    }

    // ⚠️ FILTER Ở FRONTEND vì backend chưa hỗ trợ filter theo MADANHMUC
    // TODO: Nên sửa backend để filter ở server side cho hiệu quả hơn
    books.value = allBooks.filter(book => book.MADANHMUC === props.categoryId)

    console.log(`✅ Total books from API: ${allBooks.length}`)
    console.log(`✅ Filtered books for category ${props.categoryId}: ${books.value.length} (${props.title})`)
    
    if (books.value.length > 0) {
      console.log('Sample book:', books.value[0])
    } else {
      console.warn(`⚠️ No books found for category ${props.categoryId}`)
    }
  } catch (error) {
    console.error('❌ Error fetching books:', error)
    books.value = []
  } finally {
    loading.value = false
  }
}

// Watch categoryId changes để refetch
watch(() => props.categoryId, (newId, oldId) => {
  console.log(`Category changed from ${oldId} to ${newId}`)
  fetchBooks()
})

// Format giá tiền
const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price)
}

// Get book image with proper path handling (giống book-list.vue)
const getBookImage = (book) => {
  const img = book.URLSACH || book.ANHSACH
  if (!img) return '/src/assets/img/product/default.jpg'
  
  // If already a full URL, return as is
  if (img.startsWith('http://') || img.startsWith('https://')) {
    return img
  }
  
  // If it's a path, ensure it starts with /uploads/
  if (img.startsWith('/uploads/')) {
    return img
  }
  
  // Otherwise prepend /uploads/book/
  return `/uploads/book/${img.replace(/^\/+/, '')}`
}

// Xử lý lỗi hình ảnh
const handleImageError = (e) => {
  console.log('Image error:', e.target.src)
  e.target.src = '/src/assets/img/product/default.jpg'
}

// Xem chi tiết sách
const viewDetail = (book) => {
  console.log('View detail:', book)
  router.push(`/home/book/${book.MASACH}`)
}

// Thêm vào giỏ hàng
const handleAddToCart = (book) => {
  try {
    addToCart({
      MASACH: book.MASACH,
      TENSACH: book.TENSACH,
      GIATIEN: book.GIATIEN,
      URLSACH: book.URLSACH ?? book.ANHSACH,
      SOLUONG: 1,
    })
    try { 
      ElNotification({ 
        title: 'Success', 
        message: `Đã thêm vào giỏ: ${book.TENSACH}`, 
        type: 'success' 
      }) 
    } catch (e) {}
  } catch (error) {
    console.error('Error adding to cart:', error)
    try { 
      ElNotification({ 
        title: 'Error', 
        message: 'Có lỗi khi thêm vào giỏ hàng', 
        type: 'error' 
      }) 
    } catch (e) {}
  }
}

// Wishlist reactive ids for current view
const wishlistIds = ref(getWishlistIds())

function isWished(id) { 
  return wishlistIds.value.has(id) 
}

function toggleWishlist(book) {
  toggleWishlistApi({
    MASACH: book.MASACH,
    TENSACH: book.TENSACH,
    GIATIEN: book.GIATIEN,
    URLSACH: book.URLSACH ?? book.ANHSACH,
  })
  wishlistIds.value = getWishlistIds()
  try {
    const wished = wishlistIds.value.has(book.MASACH)
    ElNotification({
      title: 'Success',
      message: wished 
        ? `Đã thêm vào yêu thích: ${book.TENSACH}` 
        : `Đã bỏ khỏi yêu thích: ${book.TENSACH}`,
      type: 'success'
    })
  } catch (e) {}
}

onMounted(() => {
  console.log('CategoryBooks component mounted with ID:', props.categoryId)
  fetchBooks()
  try { 
    onEvent('wishlist-changed', () => { 
      wishlistIds.value = getWishlistIds() 
    }) 
  } catch (e) {}
})
</script>

<style scoped>
/* Wishlist active (đã yêu thích) */
.icon-btn.wishlist.active {
  background-color: #ff6b35;
  border-color: transparent;
  color: #fff;
}
.icon-btn.wishlist.active i { color: #fff; }

/* Loading spinner */
.spinner-border {
  width: 3rem;
  height: 3rem;
  border-width: 0.3em;
}

.text-primary {
  color: #d17057 !important;
}

.text-muted {
  color: #6c757d !important;
  font-size: 16px;
}

.py-5 {
  padding-top: 3rem !important;
  padding-bottom: 3rem !important;
}
</style>
