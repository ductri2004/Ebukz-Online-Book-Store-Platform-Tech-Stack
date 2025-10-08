import request from './request'

export async function getBooks() {
  try {
    const res = await request({ url: '/book-list', method: 'get' })
    // API returns a pagination object { data: [...] }. Home expects an array, so return the data array when present.
    return res?.data ?? res ?? []
  } catch (error) {
    console.error('❌ Lỗi khi tải danh sách sách:', error)
    return []
  }
}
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

export default { getBooks, listBook, insertOrUpdateBook, deleteBook }