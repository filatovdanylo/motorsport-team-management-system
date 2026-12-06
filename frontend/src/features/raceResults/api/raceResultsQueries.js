import { queryOptions } from '@tanstack/react-query'
import { getAllRaceResults, getRaceResultById } from './raceResults.js'

export const raceResultKeys = {
  all: ['race-results'],
  list: (filters = {}) => [...raceResultKeys.all, 'list', filters],
  detail: (id) => [...raceResultKeys.all, 'detail', String(id)],
}

export const raceResultsQueryOptions = (filters = {}) =>
    queryOptions({
      queryKey: raceResultKeys.list(filters),
      queryFn: () => getAllRaceResults(filters),
    })

export const driverRaceResultsQueryOptions = (driverId) =>
    raceResultsQueryOptions({ driverId: String(driverId) })

export const raceResultQueryOptions = (id) =>
    queryOptions({
      queryKey: raceResultKeys.detail(id),
      queryFn: () => getRaceResultById(id),
    })
