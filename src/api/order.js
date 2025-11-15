import request from './request'

// 1. Lấy danh sách đơn hàng có phân trang (Cần cho admin-order.vue)
export function listOrders(params) {
    return request({
        url: '/orders', 
        method: 'get',
        params 
    });
}

// 2. Lấy chi tiết đơn hàng (Cần cho admin-order.vue)
export function getOrderDetail(id) {
    return request({
        url: `/orders/${id}`, 
        method: 'get'
    });
}

// 3. Tạo đơn hàng (Đã có, dùng cho phía người dùng)
export function createOrder(payload) {
  return request({ url: '/order', method: 'post', data: payload })
}
// 4. Tạo đơn hàng offline (Cần cho admin-order.vue)
export async function createOfflineOrder(payload) {
  return request({ url: '/admin/orders/offline', method: 'post', data: payload })
}

export default { createOrder, createOfflineOrder,listOrders, getOrderDetail }
