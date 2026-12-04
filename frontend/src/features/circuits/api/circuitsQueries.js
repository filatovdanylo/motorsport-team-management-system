import { queryOptions } from '@tanstack/react-query'
import { getAllCircuits, getCircuitById } from './circuits.js'

export const circuitKeys = {
  all: ['circuits'],
  list: () => [...circuitKeys.all, 'list'],
  detail: (id) => [...circuitKeys.all, 'detail', String(id)],
}

export const circuitsQueryOptions = () =>
    queryOptions({
      queryKey: circuitKeys.list(),
      queryFn: () => getAllCircuits(),
      staleTime: 30_000,
    })

export const circuitQueryOptions = (id) =>
    queryOptions({
      queryKey: circuitKeys.detail(id),
      queryFn: () => getCircuitById(id),
    })
