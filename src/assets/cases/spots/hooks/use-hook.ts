import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { SpotService } from "../services/spot.service";
import type { SpotInput } from "../dtos/spot.dto";

export function useSpots() {
    return useQuery({
        queryKey: ['spots'],
        queryFn: async () => {
            const result = await SpotService.listAll()
            return result
        }
    });}

export function useCreateSpot() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: SpotInput) => SpotService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['spots'] })
            toast.success('Mesa cadastrada')
        },
        onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao cadastrar mesa'))
    })
}

export function useUpdateSpot() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: SpotInput }) => SpotService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['spots'] })
            // Comandas e pedidos exibem o nome da mesa
            queryClient.invalidateQueries({ queryKey: ['guest-checks'] })
            queryClient.invalidateQueries({ queryKey: ['orders'] })
            toast.success('Mesa atualizada')
        },
        onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao atualizar mesa'))
    })
}

export function useDeleteSpot() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => SpotService.remove(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['spots'] })
            toast.success('Mesa excluída')
        },
        onError: (error) => toast.error(getApiErrorMessage(error, 'Erro ao excluir mesa'))
    })
}
