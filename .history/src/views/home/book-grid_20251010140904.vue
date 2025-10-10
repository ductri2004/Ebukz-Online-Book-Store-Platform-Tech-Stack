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

/* Cố định kích thước của toàn bộ card - kích thước cân đối hơn */
.product-style1 {
  width: 320px !important; /* Tăng chiều rộng để đẹp hơn */
  max-width: 320px !important;
  margin: 0 auto;
}

/* Container ảnh với kích thước cân đối */
.product-img {
  position: relative;
  width: 100% !important;
  height: 420px; /* Chiều cao vừa phải */
  padding: 20px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  border-radius: 10px;
  margin-bottom: 20px;
}

.product-img img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain; /* Giữ toàn bộ ảnh, không cắt */
  object-position: center;
}

/* Cố định chiều rộng phần content */
.product-content {
  width: 100%;
  padding: 0 10px;
}

/* Star rating */
.star-rating {
  margin-bottom: 8px;
}

.star-rating i {
  color: #ff6b35;
  font-size: 14px;
}

/* Author */
.product-author {
  display: block;
  font-size: 13px;
  color: #666;
  margin-bottom: 10px;
}

/* Title - giới hạn chiều cao để cân đối */
.product-title {
  min-height: 65px;
  max-height: 65px;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2; /* Giới hạn 2 dòng */
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-title a {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  color: #2c3e50;
  text-decoration: none;
  transition: color 0.3s;
}

.product-title a:hover {
  color: #ff6b35;
}

/* Price list */
.price-list {
  margin-bottom: 15px;
  padding: 0;
  list-style: none;
}

.price-list li {
  display: inline-block;
  font-size: 20px;
  font-weight: 700;
  color: #ff6b35;
  margin-right: 10px;
}

.price-list li del {
  font-size: 16px;
  color: #999;
  font-weight: 400;
}

/* Button */
.product-btn {
  margin-top: 15px;
}

.vs-btn {
  display: inline-block;
  width: 100%;
  padding: 12px 20px;
  background-color: #d17057;
  color: white;
  text-align: center;
  border-radius: 50px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
}

.vs-btn:hover {
  background-color: #b85d47;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(209, 112, 87, 0.3);
}

/* Wishlist button */
.product-btns {
  position: absolute;
  top: 15px;
  right: 15px;
  z-index: 10;
}

.icon-btn.wishlist {
  width: 40px;
  height: 40px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}

.icon-btn.wishlist:hover {
  background-color: #ff6b35;
  color: white;
  transform: scale(1.1);
}

.icon-btn.wishlist i {
  font-size: 18px;
}

/* Hot/Discount badges */
.post-box {
  position: absolute;
  top: 15px;
  left: 15px;
  z-index: 10;
  padding: 0;
  margin: 0;
  list-style: none;
}

.post-box li {
  display: inline-block;
  padding: 5px 12px;
  background-color: #ff6b35;
  color: white;
  font-size: 12px;
  font-weight: 600;
  border-radius: 20px;
  margin-right: 5px;
  margin-bottom: 5px;
}
</style>
