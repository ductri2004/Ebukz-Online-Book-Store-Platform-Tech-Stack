import request from "./request";

// Lấy danh sách tất cả người dùng (có phân trang)
export function getAllUsers(data) {
  return request({
    url: "/users",
    method: "get",
    params: data,
  });
}

// Lấy thông tin người dùng theo ID
export function getUserById(id) {
  return request({
    url: `/users/${id}`,
    method: "get",
  });
}

// Cập nhật thông tin người dùng
export function updateUser(id, data) {
  return request({
    url: `/users/${id}`,
    method: "put",
    data,
  });
}

// Lấy thông tin người dùng hiện tại (từ JWT token)
export function getProfile() {
  return request({
    url: "/profile",
    method: "get",
  });
}
