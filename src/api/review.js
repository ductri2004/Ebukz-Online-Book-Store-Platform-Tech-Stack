import request from "./request";

// Lấy tất cả đánh giá (có phân trang)
export function listReviews(data) {
  return request({
    url: "/reviews",
    method: "get",
    params: data,
  });
}

// Lấy đánh giá theo ID sách (dựa theo ReviewController::getByBook)
export function getReviewsByBook(bookId) {
  return request({
    url: `/reviews/book/${bookId}`,
    method: "get",
  });
}

// Lấy chi tiết một đánh giá (Route::get('/reviews/{id}'))
export function getReviewById(id) {
  return request({
    url: `/reviews/${id}`,
    method: "get",
  });
}

// Thêm đánh giá mới
export function createReview(data) {
  return request({
    url: "/reviews",
    method: "post",
    data,
  });
}

// Cập nhật đánh giá
export function updateReview(id, data) {
  return request({
    url: `/reviews/${id}`,
    method: "put",
    data,
  });
}

// Xóa đánh giá
export function deleteReview(id) {
  return request({
    url: `/reviews/${id}`,
    method: "delete",
  });
}

// Lấy thống kê đánh giá theo sách
export function getReviewStatsByBook(bookId) {
  return request({
    url: `/reviews/stats/${bookId}`,
    method: "get",
  });
}
