import request from "./request";

export function listBook(data) {
  // Build query params
  let url = `/book-list?per_page=${data.per_page}&page=${data.page}&search=${data.search || ""}&status=${data.status || "all"}`;

  // Thêm filter theo category nếu có - backend sử dụng MADANHMUC
  if (data.MADANHMUC) {
    url += `&MADANHMUC=${data.MADANHMUC}`;
  }

  return request({
    url: url,
    method: "get",
  });
}

export function insertOrUpdateBook(data) {
  return request({
    url: "/book",
    method: "post",
    data,
  });
}

export function deleteBook(data) {
  return request({
    url: `/book`,
    method: "delete",
    data: data,
  });
}

export function exportExcel(data){
    return request({
        url: `/book/export-excel`,
        method: 'post',
        data: data,
        responseType: 'blob',
    })
}

export function getExcelSheets(data){
    return request({
        url: `/book/get-excel-sheets`,
        method: 'post',
        data: data,
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
}

export function importExcel(data){
    return request({
        url: `/book/import-excel`,
        method: 'post',
        data: data,
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
}


export function verifyExcelData(data){
    return request({
        url: `/book/verify-excel-data`,
        method: 'post',
        data: data,
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
}
