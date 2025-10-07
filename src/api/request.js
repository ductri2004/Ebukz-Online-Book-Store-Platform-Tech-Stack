import axios from 'axios'
import { ElMessage } from 'element-plus'
// Tạo instance của Axios
const request = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  timeout: 20000, 
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
  }
})

request.interceptors.response.use(
  response => {
    const res = response.data
    return res
  },
  error => {
    ElMessage.error(error.response?.data?.message || 'Server error!')
    return Promise.reject(error)
  }
)

export default request
