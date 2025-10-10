import request from './request'

export function listBook(data) {
  // Build query params
  let url = `/book-list?per_page=${data.per_page}&page=${data.page}`
  
  // Thêm filter theo category nếu có
  if (data.category_id) {
    url += `&category_id=${data.category_id}`
  }
  
  return request({
    url: url,
    method: 'get',
  })
}
data.
export function insertOrUpdateBook(data) {
    return request({
        url: '/book',
        method: 'post',
        data
    })
}

export function deleteBook(id) {
    return request({
        url: `/book?id=${id}`,
        method: 'delete',
    })
}