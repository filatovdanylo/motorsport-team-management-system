import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createContract, deleteContract, updateContract } from './contracts.js'
import { contractKeys } from './contractsQueries.js'

export function useCreateContract() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createContract,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: contractKeys.all }),
  })
}

export function useUpdateContract(id) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (contract) => updateContract(id, contract),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: contractKeys.all }),
  })
}

export function useDeleteContract() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteContract,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: contractKeys.detail(id) })
      return queryClient.invalidateQueries({ queryKey: contractKeys.all })
    },
  })
}
