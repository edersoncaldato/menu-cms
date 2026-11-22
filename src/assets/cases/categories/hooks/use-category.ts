import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { CategoryService } from "../service/category.service";
import type { CategoryInput } from "../dtos/category.dto";

export function useCategories() {
    return useQuery({
        queryKey: ['categories'],
        queryFn: CategoryService.listAll
    })
}

export function useCategory(id: string) {
    return useQuery({
        queryKey: ['category', id],
        queryFn: () => CategoryService.findOne(id),
        enabled: !!id
    })
}

export function useCreateCategory() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: CategoryInput) => CategoryService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] })
            toast.success('Categoria cadastrada')
        },
        onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao cadastrar categoria'))
    })
}

export function useUpdateCategory() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: CategoryInput }) => CategoryService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] })
            // Produtos exibem o nome da categoria, então também recarregam
            queryClient.invalidateQueries({ queryKey: ['products'] })
            toast.success('Categoria atualizada')
        },
        onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao atualizar categoria'))
    })
}

export function useDeleteCategory() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => CategoryService.remove(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] })
            queryClient.invalidateQueries({ queryKey: ['products'] })
            toast.success('Categoria excluída')
        },
        onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao excluir categoria'))
    })
}
