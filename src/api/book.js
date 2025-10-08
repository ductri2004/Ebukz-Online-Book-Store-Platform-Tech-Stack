import request from './request'

export function listBook(data) {
  return request({
    url: `/book-list?per_page=${data.per_page}&page=${data.page}`,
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

export default { listBook, insertOrUpdateBook, deleteBook }