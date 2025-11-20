import request from './request'

// getSalesReport: fetch sales analytics with optional filters (period, from/to, group_by, include_orders)
export function getSalesReport(params) {
  return request({
    url: '/reports/sales',
    method: 'get',
    params
  })
}

export default { getSalesReport }
