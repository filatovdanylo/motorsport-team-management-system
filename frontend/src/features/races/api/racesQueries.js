import { queryOptions } from '@tanstack/react-query'
import { getAllRaces, getRaceById } from './races.js'

export const raceKeys = {
  all: ['races'],
  list: () => [...raceKeys.all, 'list'],
  detail: (id) => [...raceKeys.all, 'detail', String(id)],
}

export const racesQueryOptions = () =>
    queryOptions({
      queryKey: raceKeys.list(),
      queryFn: () => getAllRaces(),
    })

export const raceQueryOptions = (id) =>
    queryOptions({
      queryKey: raceKeys.detail(id),
      queryFn: () => getRaceById(id),
    })
