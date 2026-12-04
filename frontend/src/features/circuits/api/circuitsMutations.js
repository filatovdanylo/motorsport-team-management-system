import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCircuit, deleteCircuit, updateCircuit } from './circuits.js'
import { circuitKeys } from './circuitsQueries.js'

export function useCreateCircuit() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createCircuit,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: circuitKeys.all }),
  })
}

export function useUpdateCircuit(id) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (circuit) => updateCircuit(id, circuit),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: circuitKeys.all }),
  })
}

export function useDeleteCircuit() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteCircuit,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: circuitKeys.detail(id) })
      return queryClient.invalidateQueries({ queryKey: circuitKeys.list() })
    },
  })
}
