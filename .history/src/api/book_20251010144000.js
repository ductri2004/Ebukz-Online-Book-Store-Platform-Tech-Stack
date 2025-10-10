import request from './request'

export function listBook(data) {
  // Build query params
  let url = `/book-list?per_page=${data.per_page}&page=${data.page}`
  
  // Thêm filter theo category nếu có - backend sử dụng MADANHMUC
  if (data.MADANHMUC) {
    url += `&MADANHMUC=${data.MADANHMUC}`
  }
  
  return request({
    url: url,
    method: 'get',
  })
}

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