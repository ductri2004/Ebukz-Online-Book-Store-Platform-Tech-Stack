import request from './request'

export function login(data) {
  return request({
    url: '/login',
    method: 'post',
    data
  })
}

export function register(data) {
  return request({
    url: '/register',
    method: 'post',
    data
  })
}

export function sendCode(data) {
  return request({
    url: '/send-code',
    method: 'post',
    data
  })
}

export function verifyCode(data) {
  return request({
    url: '/verify-code',
    method: 'post',
    data
  })
}

export function resetPassword(data) {
  return request({
    url: '/reset-password',
    method: 'post',
    data
  })
}


export function refreshToken() {
  return request({
    url: '/refresh',
    method: 'get',
  })
}

