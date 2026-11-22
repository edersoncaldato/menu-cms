import { api } from '@/lib/axios'
import type { OrderDTO, OrderStatus } from '../dtos/order.dto'

const ENDPOINT = '/orders'

export const OrderService = {
  // Pedidos de todas as comandas abertas (usado no Kanban)
  async listFromOpenedGuestChecks(): Promise<OrderDTO[]> {
    const result = await api.get<OrderDTO[]>(ENDPOINT, {
      params: { guestCheckStatus: 'OPENED' },
    })
    return result.data
  },

  async updateStatus(id: string, status: OrderStatus): Promise<OrderDTO> {
    const result = await api.patch<OrderDTO>(`${ENDPOINT}/${id}/status`, { status })
    return result.data
  },
}
