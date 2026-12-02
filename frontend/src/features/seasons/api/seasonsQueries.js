import { queryOptions } from '@tanstack/react-query'
import { getAllSeasons, getSeasonById } from './seasons.js'

export const seasonKeys = {
  all: ['seasons'],
  list: () => [...seasonKeys.all, 'list'],
  detail: (id) => [...seasonKeys.all, 'detail', String(id)],
}

export const seasonsQueryOptions = () =>
    queryOptions({
      queryKey: seasonKeys.list(),
      queryFn: () => getAllSeasons(),
      staleTime: 30_000,
    })

export const seasonQueryOptions = (id) =>
    queryOptions({
      queryKey: seasonKeys.detail(id),
      queryFn: () => getSeasonById(id),
    })
