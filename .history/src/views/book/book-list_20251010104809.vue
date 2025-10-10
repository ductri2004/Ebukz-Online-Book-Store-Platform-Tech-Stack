<template>
  <div class="book-list-container">
    <!-- Breadcrumb -->
    <div class="breadcrumb-wrapper">
      <div class="container">
        <div class="breadcrumb-content">
          <h1 class="breadcrumb-title">Danh Sách Sách</h1>
          <div class="breadcrumb-links">
            <router-link to="/home">Trang chủ</router-link>
            <span class="separator">/</span>
            <span>Danh sách sách</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Book List -->
    <div class="container py-5">
      <div class="row">
        <!-- Filter Sidebar (Optional) -->
        <div class="col-lg-3 mb-4">
          <div class="filter-widget">
            <h4>Lọc sách</h4>
            <div class="filter-group">
              <label>Tìm kiếm</label>
              <input
                v-model="searchQuery"
                type="text"
                class="form-control"
                placeholder="Nhập tên sách..."
                @input="handleSearch"
              />
            </div>
          </div>
        </div>

        <!-- Book Grid -->
        <div class="col-lg-9">
          <div v-if="loading" class="text-center py-5">
            <div class="spinner-border" role="status">
              <span class="visually-hidden">Đang tải...</span>
            </div>
          </div>

          <div v-else-if="books.length === 0" class="text-center py-5">
            <p class="text-muted">Không tìm thấy sách nào</p>
          </div>

          <div v-else>
            <div class="row gy-30 mb-40 filter-active">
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
                      <a class="vs-btn" href="#" @click.prevent="addToCart(book)">Add To Cart</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pagination -->
            <div class="pagination-wrapper mt-5">
              <nav>
                <ul class="pagination justify-content-center">
                  <li
                    class="page-item"
                    :class="{ disabled: currentPage === 1 }"
                  >
                    <a
                      class="page-link"
                      @click.prevent="changePage(currentPage - 1)"
                    >
                      Trước
                    </a>
                  </li>
                  <li
                    v-for="page in totalPages"
                    :key="page"
                    class="page-item"
                    :class="{ active: page === currentPage }"
                  >
                    <a class="page-link" @click.prevent="changePage(page)">
                      {{ page }}
                    </a>
                  </li>
                  <li
                    class="page-item"
                    :class="{ disabled: currentPage === totalPages }"
                  >
                    <a
                      class="page-link"
                      @click.prevent="changePage(currentPage + 1)"
                    >
                      Sau
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { listBook } from "@/api/book";
import { ElMessage } from "element-plus";

const books = ref([]);
const loading = ref(false);
const currentPage = ref(1);
const perPage = ref(12);
const totalPages = ref(1);
const searchQuery = ref("");

// Lấy danh sách sách
const fetchBooks = async () => {
  loading.value = true;
  try {
    const response = await listBook({
      page: currentPage.value,
      per_page: perPage.value,
    });

    if (response.code === 200) {
      books.value = response.data.data || [];
      totalPages.value = response.data.last_page || 1;
      currentPage.value = response.data.current_page || 1;
    } else {
      ElMessage.error("Không thể tải danh sách sách");
    }
  } catch (error) {
    console.error("Error fetching books:", error);
    ElMessage.error("Đã xảy ra lỗi khi tải danh sách sách");
  } finally {
    loading.value = false;
  }
};

// Thay đổi trang
const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    fetchBooks();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

// Tìm kiếm (có thể mở rộng)
const handleSearch = () => {
  // Implement search logic if needed
  console.log("Searching for:", searchQuery.value);
};

// Format giá tiền
const formatPrice = (price) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
};

// Xử lý lỗi hình ảnh
const handleImageError = (e) => {
  e.target.src = "/img/product/default.jpg";
};

// Xem chi tiết sách
const viewDetail = (book) => {
  // Navigate to book detail page
  console.log("View detail:", book);
  ElMessage.info("Chức năng xem chi tiết đang được phát triển");
};

// Thêm vào giỏ hàng
const addToCart = (book) => {
  // Add to cart logic
  console.log("Add to cart:", book);
  ElMessage.success(`Đã thêm "${book.TENSACH}" vào giỏ hàng`);
};

// Thêm vào wishlist
const addToWishlist = (book) => {
  console.log("Add to wishlist:", book);
  ElMessage.success(`Đã thêm "${book.TENSACH}" vào danh sách yêu thích`);
};

onMounted(() => {
  fetchBooks();
});
</script>

<style scoped>
.book-list-container {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.breadcrumb-wrapper {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 0;
  color: white;
}

.breadcrumb-content {
  text-align: center;
}

.breadcrumb-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 15px;
}

.breadcrumb-links a {
  color: white;
  text-decoration: none;
  transition: opacity 0.3s;
}

.breadcrumb-links a:hover {
  opacity: 0.8;
}

.separator {
  margin: 0 10px;
}

.filter-widget {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.filter-widget h4 {
  margin-bottom: 20px;
  font-size: 1.25rem;
  font-weight: 600;
}

.filter-group {
  margin-bottom: 15px;
}

.filter-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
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

.pagination-wrapper {
  margin-top: 40px;
}

.pagination .page-link {
  color: #667eea;
  border: 1px solid #dee2e6;
  padding: 10px 15px;
  margin: 0 5px;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;
}

.pagination .page-link:hover {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.pagination .page-item.active .page-link {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.pagination .page-item.disabled .page-link {
  cursor: not-allowed;
  opacity: 0.5;
}

@media (max-width: 768px) {
  .breadcrumb-title {
    font-size: 2rem;
  }

  .filter-widget {
    margin-bottom: 30px;
  }
}
</style>
