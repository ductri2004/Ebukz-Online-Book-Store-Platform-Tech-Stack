<template>
  <div class="row gy-30 mb-40">
    <div 
      v-for="book in books" 
      :key="book.MASACH" 
      class="col-xl-6 col-lg-6 col-md-12"
    >
      <div class="product-card-horizontal">
        <!-- Phần ảnh bên trái -->
        <div class="product-img-wrapper">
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
        </div>

        <!-- Phần thông tin bên phải -->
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
import { ref, onMounted, watch } from 'vue'
import { listBook } from '@/api/book'
import { addToCart } from '@/api/cart'

// Nhận props từ component cha
const props = defineProps({
  selectedCategory: {
    type: Number,
    default: null
  }
})

const books = ref([])

// Lấy danh sách sách theo category
const fetchBooks = async (categoryId = null) => {
  try {
    const params = {
      page: 1,
      per_page: 6, // Hiển thị 6 sách
    }
    
    // Nếu có category được chọn, thêm vào params
    if (categoryId) {
      params.category_id = categoryId // Hoặc tên param mà API của bạn yêu cầu
      // Có thể là: params.MADANHMUC = categoryId
    }
    
    const response = await listBook(params)
    
    console.log('BookList API Response:', response)
    console.log('Filter by category:', categoryId)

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
    
    console.log('BookList books:', books.value)
    console.log('Books count:', books.value.length)
  } catch (error) {
    console.error('Error fetching books:', error)
    books.value = []
  }
}

// Watch selectedCategory để fetch lại khi thay đổi
watch(() => props.selectedCategory, (newCategoryId) => {
  console.log('Category changed to:', newCategoryId)
  fetchBooks(newCategoryId)
}, { immediate: false })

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
  // Load tất cả sách ban đầu (không filter)
  fetchBooks(props.selectedCategory)
})
</script>

<style scoped>
/* Layout ngang - ảnh trái, thông tin phải */
.product-card-horizontal {
  display: flex;
  flex-direction: row;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  height: 100%;
}

.product-card-horizontal:hover {
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.12);
  transform: translateY(-3px);
}

/* Wrapper cho phần ảnh */
.product-img-wrapper {
  flex-shrink: 0;
  width: 195px;
}

/* Container ảnh với kích thước cố định 195x310 */
.product-img {
  position: relative;
  width: 195px;
  height: 310px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff; /* Nền màu trắng */
}

.product-img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

/* Wishlist button */
.product-btns {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 10;
}

.icon-btn.wishlist {
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: all 0.3s;
  border: none;
  text-decoration: none;
  color: #666;
}

.icon-btn.wishlist:hover {
  background-color: #ff6b35;
  color: white;
  transform: scale(1.1);
}

.icon-btn.wishlist i {
  font-size: 16px;
}

/* Hot/Discount badges */
.post-box {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 10;
  padding: 0;
  margin: 0;
  list-style: none;
  display: flex;
  gap: 5px;
}

.post-box li {
  display: inline-block;
  padding: 4px 10px;
  background-color: #ff6b35;
  color: white;
  font-size: 11px;
  font-weight: 600;
  border-radius: 4px;
}

.post-box li:first-child {
  background-color: #e74c3c;
}

.post-box li:last-child {
  background-color: #3498db;
}

/* Phần content bên phải */
.product-content {
  flex: 1;
  padding: 25px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0; /* Để text truncate hoạt động */
}

/* Star rating */
.star-rating {
  margin-bottom: 8px;
  display: flex;
  gap: 2px;
}

.star-rating i {
  color: #ffc107;
  font-size: 14px;
}

/* Author */
.product-author {
  display: block;
  font-size: 13px;
  color: #7f8c8d;
  margin-bottom: 10px;
}

.product-author strong {
  color: #2c3e50;
}

/* Title */
.product-title {
  margin-bottom: 12px;
  min-height: 50px;
}

.product-title a {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
  color: #2c3e50;
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.3s;
}

.product-title a:hover {
  color: #d17057;
}

/* Price list */
.price-list {
  margin-bottom: 15px;
  padding: 0;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 10px;
}

.price-list li {
  font-size: 22px;
  font-weight: 700;
  color: #d17057;
}

.price-list li del {
  font-size: 16px;
  color: #95a5a6;
  font-weight: 400;
  text-decoration: line-through;
}

/* Button */
.product-btn {
  margin-top: auto;
}

.vs-btn {
  display: inline-block;
  padding: 12px 30px;
  background-color: #d17057;
  color: white;
  text-align: center;
  border-radius: 50px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
  border: none;
  cursor: pointer;
}

.vs-btn:hover {
  background-color: #b85d47;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(209, 112, 87, 0.3);
  color: white;
}

/* Responsive */
@media (max-width: 768px) {
  .product-card-horizontal {
    flex-direction: column;
  }
  
  .product-img-wrapper {
    width: 100%;
  }
  
  .product-img {
    width: 100%;
    height: 400px;
  }
}
</style>
