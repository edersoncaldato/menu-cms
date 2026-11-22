import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { getApiErrorMessage } from '@/lib/axios'
import { ProductService } from '../services/product.service'
import type { ProductInput } from '../dtos/product.dto'

export function useProducts(categoryId: string | undefined) {
  return useQuery({
    queryKey: ['products', categoryId],
    queryFn: () => ProductService.listAll(categoryId),
    enabled: !!categoryId,
  })
}

// Todos os produtos (inclusive inativos) para a tela do CMS
export function useAllProducts() {
  return useQuery({
    queryKey: ['products', 'all'],
    queryFn: ProductService.listAllWithInactive,
  })
}

// Invalidar ['products'] atualiza todas as listas de produtos
export function useCreateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: ProductInput) => ProductService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      toast.success('Produto cadastrado')
    },
    onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao cadastrar produto')),
  })
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ProductInput }) => ProductService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      toast.success('Produto atualizado')
    },
    onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao atualizar produto')),
  })
}

export function useDeleteProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => ProductService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      toast.success('Produto excluído')
    },
    onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao excluir produto')),
  })
}
