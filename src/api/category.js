import request from './request'

export function getCategory() {
  return request({
    url: '/category-list',
    method: 'get',
  })
}

export function getCategoryById(id) {
  return request({
    url: `/categories/${id}`,
    method: 'get',
  })
}