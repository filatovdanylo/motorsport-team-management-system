import { apiFetch } from '../../../shared/api/apiClient.js'

export function getAllCircuits() {
  return apiFetch('/api/circuits')
}

export function getCircuitById(id) {
  return apiFetch(`/api/circuits/${id}`)
}

export function createCircuit(circuit) {
  return apiFetch('/api/circuits', { method: 'POST', body: circuit })
}

export function updateCircuit(id, circuit) {
  return apiFetch(`/api/circuits/${id}`, { method: 'PUT', body: circuit })
}

export function deleteCircuit(id) {
  return apiFetch(`/api/circuits/${id}`, { method: 'DELETE' })
}
