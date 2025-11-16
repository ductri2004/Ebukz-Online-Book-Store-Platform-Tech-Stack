import request from './request'

// createOrder: send order payload to backend and return response.data (uses request interceptors)
export async function createOrder(payload) {
  return request({ url: '/order', method: 'post', data: payload })
}

// createOfflineOrder: admin creates walk-in order with optional customer email context
export async function createOfflineOrder(payload) {
  return request({ url: '/admin/orders/offline', method: 'post', data: payload })
}

export default { createOrder, createOfflineOrder }
export function getOrder(payload) {
  return request({
    url: '/order',
    method: 'get',
    params: payload
  })
}

export function requestCancelOrder(id) {
   return request({
    url: `/order/${id}/cancel`,
    method: 'get'
  })
}
