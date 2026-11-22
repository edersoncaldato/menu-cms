import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/axios";
import { OrderService } from "../services/order.service";
import { ORDER_STATUS } from "../components/order-status";
import type { OrderStatus } from "../dtos/order.dto";

export function useOpenedOrders() {
    return useQuery({
        queryKey: ["orders"],
        queryFn: OrderService.listFromOpenedGuestChecks,
    });
}

export function useUpdateOrderStatus() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, status }: { id: string; status: OrderStatus }) => OrderService.updateStatus(id, status),
        // Sempre recarrega do servidor (sucesso ou erro): assim a tela mostra o status gravado
        onSettled: () => {
            // O prefixo ["guest-checks"] invalida a lista E o detalhe de uma vez
            queryClient.invalidateQueries({ queryKey: ["guest-checks"] });
            queryClient.invalidateQueries({ queryKey: ["orders"] });
        },
        onSuccess: (_order, { status }) => toast.success(`Pedido marcado como "${ORDER_STATUS[status].label}"`),
        onError: (error) => toast.error(getApiErrorMessage(error, "Erro ao alterar status do pedido")),
    });
}
