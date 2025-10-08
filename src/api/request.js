import axios from 'axios'
import { ElMessage } from 'element-plus'
// Tạo instance của Axios
const request = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  timeout: 20000, 
  headers: {
    'Content-Type': 'application/json',
    // Do not hardcode Authorization here because token may be set after app start.
    // We'll attach the token dynamically in a request interceptor below.
  }
})

// Attach token dynamically before each request so changes to localStorage are respected
request.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers = config.headers || {}
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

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
