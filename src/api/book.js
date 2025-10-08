import request from './request'

export async function getBooks() {
  try {
    const res = await request({ url: '/book-list', method: 'get' })
    return res
  } catch (error) {
    console.error('❌ Lỗi khi tải danh sách sách:', error)
    return []
  }
}

export default { getBooks }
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