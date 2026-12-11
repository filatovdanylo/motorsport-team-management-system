import { apiFetch } from '../../../shared/api/apiClient.js'

export function getCsrf() {
  return apiFetch('/api/auth/csrf')
}

export function getMe() {
  return apiFetch(`/api/auth/me`)
}

export function register(registerRequest) {
  return apiFetch('/api/auth/register', { method: 'POST', body: registerRequest })
}

export function login(loginRequest) {
  return apiFetch(`/api/auth/login`, { method: 'POST', body: loginRequest })
}

export function logout() {
  return apiFetch(`/api/auth/logout`, { method: 'POST' })
}

export function resetPassword(resetPasswordRequest) {
  return apiFetch(`/api/auth/password`, { method: 'POST', body: resetPasswordRequest })
}