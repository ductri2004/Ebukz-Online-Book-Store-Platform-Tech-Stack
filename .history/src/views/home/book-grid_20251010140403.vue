<template>
  <div class="row gy-30 mb-40 filter-active">
    <div 
      v-for="book in books" 
      :key="book.MASACH" 
      class="col-xl-4 col-lg-6 col-md-6 filter-item"
    >
      <div class="product-style1 style2 wow animate__fadeInUp" data-wow-delay="0.30s">
        <div class="product-img">
          <img 
            :src="book.URLSACH || book.ANHSACH || '@/assets/img/product/product-img-2-1.jpg'" 
            alt="product image"
          >
          <div class="product-btns">
            <a href="#" class="icon-btn wishlist" @click.prevent="addToWishlist(book)">
              <i class="far fa-heart"></i>
            </a>
          </div>
          <ul class="post-box" v-if="book.ISHOT || book.DISCOUNT">
            <li v-if="book.ISHOT">Hot</li>
            <li v-if="book.DISCOUNT">-{{ book.DISCOUNT }}%</li>
          </ul>
        </div>
        <div class="product-content">
          <div class="star-rating">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>
          <span class="product-author"><strong>By:</strong> {{ book.TACGIA || 'Unknown' }}</span>
          <h2 class="product-title">
            <a href="#" @click.prevent="viewDetail(book)">{{ book.TENSACH }}</a>
          </h2>
          <ul class="price-list">
            <li v-if="book.GIAGOC && book.GIAGOC > book.GIATIEN"><del>{{ formatPrice(book.GIAGOC) }}</del></li>
            <li>{{ formatPrice(book.GIATIEN) }}</li>
          </ul>
          <div class="product-btn">
            <a class="vs-btn" href="#" @click.prevent="handleAddToCart(book)">Add To Cart</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { listBook } from '@/api/book'
import { addToCart } from '@/api/cart'

const books = ref([])

// Lấy danh sách sách
const fetchBooks = async () => {
  try {
    const response = await listBook({
      page: 1,
      per_page: 6, // Hiển thị 6 sách
    })
    
    console.log('BookGrid API Response:', response)

    // Xử lý nhiều trường hợp response khác nhau
    if (response?.code === 200) {
      books.value = response.data.data || response.data || []
    } else if (response?.data) {
      // Trường hợp response trực tiếp là data
      books.value = Array.isArray(response.data) ? response.data : (response.data.data || [])
    } else if (Array.isArray(response)) {
      // Trường hợp response là array
      books.value = response
    } else {
      books.value = []
    }
    
    console.log('BookGrid books:', books.value)
  } catch (error) {
    console.error('Error fetching books:', error)
    books.value = []
  }
}

// Format giá tiền
const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price)
}

// Xử lý lỗi hình ảnh
const handleImageError = (e) => {
  e.target.src = '/img/product/default.jpg'
}

// Xem chi tiết sách
const viewDetail = (book) => {
  console.log('View detail:', book)
  alert('Chức năng xem chi tiết đang được phát triển')
}

// Thêm vào giỏ hàng
const handleAddToCart = (book) => {
  try {
    // Sử dụng đúng cấu trúc API với uppercase keys như trong home.vue
    addToCart({
      MASACH: book.MASACH,
      TENSACH: book.TENSACH,
      GIATIEN: book.GIATIEN,
      URLSACH: book.URLSACH ?? book.ANHSACH,
      SOLUONG: 1,
    })
    alert(`🛒 Đã thêm "${book.TENSACH}" vào giỏ hàng!`)
  } catch (error) {
    console.error('Error adding to cart:', error)
    alert('Có lỗi khi thêm vào giỏ hàng')
  }
}

// Thêm vào wishlist
const addToWishlist = (book) => {
  console.log('Add to wishlist:', book)
  alert(`❤️ Đã thêm "${book.TENSACH}" vào danh sách yêu thích`)
}

onMounted(() => {
  fetchBooks()
})
</script>

<style scoped>
/* Cố định chiều rộng của cả column để tất cả card đồng nhất */
.filter-item {
  display: flex;
  justify-content: center;
}

/* Cố định kích thước của toàn bộ card */
.product-style1 {
  width: 280px !important; /* Chiều rộng cố định cho tất cả card */
  max-width: 280px !important;
  margin: 0 auto;
}

.product-img {
  position: relative;
  width: 280px !important; /* Cố định chiều rộng */
  height: 380px; /* Chiều cao cố định */
  padding: 15px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-radius: 8px;
}

.product-img img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain; /* Giữ toàn bộ ảnh, không cắt */
  object-position: center;
}

/* Cố định chiều rộng phần content để không bị đẩy bởi text dài */
.product-content {
  width: 280px !important;
}

/* Giới hạn chiều cao title để không bị tràn */
.product-title {
  min-height: 60px;
  display: -webkit-box;
  -webkit-line-clamp: 2; /* Giới hạn 2 dòng */
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
