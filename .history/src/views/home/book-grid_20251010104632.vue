<template>
  <div class="book-grid-wrapper">
    <!-- Debug info -->
    <div v-if="books.length === 0" class="text-center py-4">
      <p class="text-muted">Đang tải sách... ({{ books.length }} items)</p>
    </div>
    
    <div v-else class="row gy-30 mb-40 filter-active">
      <div
        v-for="book in books"
        :key="book.MASACH"
        class="col-xl-4 col-lg-6 col-md-6 filter-item"
      >
      <div class="product-style1 style2 wow animate__fadeInUp" data-wow-delay="0.30s">
        <div class="product-img">
          <img
            :src="book.URLSACH || book.ANHSACH || '/img/product/default.jpg'"
            :alt="book.TENSACH"
            @error="handleImageError"
          />
          <div class="product-btns">
            <a href="#" class="icon-btn wishlist" @click.prevent="addToWishlist(book)">
              <i class="far fa-heart"></i>
            </a>
          </div>
          <ul class="post-box" v-if="book.DISCOUNT || book.ISHOT">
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
          <span class="product-author">
            <strong>By:</strong> {{ book.TACGIA || 'Unknown Author' }}
          </span>
          <h2 class="product-title">
            <a href="#" @click.prevent="viewDetail(book)">{{ book.TENSACH }}</a>
          </h2>
          <ul class="price-list">
            <li v-if="book.GIAGOC && book.GIAGOC > book.GIATIEN">
              <del>{{ formatPrice(book.GIAGOC) }}</del>
            </li>
            <li>{{ formatPrice(book.GIATIEN) }}</li>
          </ul>
          <div class="product-btn">
            <a class="vs-btn" href="#" @click.prevent="handleAddToCart(book)">Add To Cart</a>
          </div>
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
import { ElMessage } from 'element-plus'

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
  ElMessage.info('Chức năng xem chi tiết đang được phát triển')
}

// Thêm vào giỏ hàng
const handleAddToCart = (book) => {
  try {
    addToCart({
      masach: book.MASACH,
      tensach: book.TENSACH,
      gia: book.GIATIEN,
      anhsach: book.URLSACH || book.ANHSACH,
      soluong: 1,
    })
    ElMessage.success(`Đã thêm "${book.TENSACH}" vào giỏ hàng`)
  } catch (error) {
    console.error('Error adding to cart:', error)
    ElMessage.error('Có lỗi khi thêm vào giỏ hàng')
  }
}

// Thêm vào wishlist
const addToWishlist = (book) => {
  console.log('Add to wishlist:', book)
  ElMessage.success(`Đã thêm "${book.TENSACH}" vào danh sách yêu thích`)
}

onMounted(() => {
  fetchBooks()
})
</script>

<style scoped>
.book-grid-wrapper {
  width: 100%;
  min-height: 200px;
  background: #f0f0f0; /* Debug: màu nền để thấy component */
  padding: 20px 0;
}

/* Product Style */
.gy-30 {
  row-gap: 30px;
}

.mb-40 {
  margin-bottom: 40px;
}

.product-style1 {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  height: 100%;
}

.product-style1:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.product-img {
  position: relative;
  overflow: hidden;
  padding-top: 140%;
}

.product-img img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-style1:hover .product-img img {
  transform: scale(1.05);
}

.product-btns {
  position: absolute;
  top: 15px;
  right: 15px;
  z-index: 10;
}

.icon-btn {
  width: 40px;
  height: 40px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #333;
  text-decoration: none;
  transition: all 0.3s;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.icon-btn:hover {
  background: #667eea;
  color: white;
  transform: scale(1.1);
}

.post-box {
  position: absolute;
  top: 15px;
  left: 15px;
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.post-box li {
  background: #ff4757;
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
}

.product-content {
  padding: 20px;
}

.star-rating {
  margin-bottom: 10px;
}

.star-rating i {
  color: #ffc107;
  font-size: 14px;
}

.product-author {
  display: block;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.product-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 15px;
}

.product-title a {
  color: #333;
  text-decoration: none;
  transition: color 0.3s;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-title a:hover {
  color: #667eea;
}

.price-list {
  list-style: none;
  padding: 0;
  margin: 0 0 15px 0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.price-list li {
  font-size: 1.2rem;
  font-weight: 700;
  color: #667eea;
}

.price-list li del {
  color: #999;
  font-size: 1rem;
  font-weight: 400;
}

.product-btn {
  margin-top: auto;
}

.vs-btn {
  display: inline-block;
  width: 100%;
  padding: 12px 20px;
  background: #667eea;
  color: white;
  text-align: center;
  text-decoration: none;
  border-radius: 5px;
  font-weight: 600;
  transition: all 0.3s;
  border: none;
  cursor: pointer;
}

.vs-btn:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
}
</style>
