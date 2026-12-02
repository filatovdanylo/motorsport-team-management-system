import { apiFetch } from '../../../shared/api/apiClient.js'

export function getAllSeasons() {
  return apiFetch('/api/seasons')
}

export function getSeasonById(id) {
  return apiFetch(`/api/seasons/${id}`)
}

export function createSeason(season) {
  return apiFetch('/api/seasons', { method: 'POST', body: season })
}

export function updateSeason(id, season) {
  return apiFetch(`/api/seasons/${id}`, { method: 'PUT', body: season })
}

export function deleteSeason(id) {
  return apiFetch(`/api/seasons/${id}`, { method: 'DELETE' })
}
