import type { ProductDTO } from "@/assets/cases/products/dtos/product.dto";
import type { SpotDTO } from "@/assets/cases/spots/dtos/spot.dto";

export type OrderStatus = "NEW" | "PREPARING" | "READY" | "DELIVERED";

export interface OrderItemDTO {
  id: string;
  product: ProductDTO;
  quantity: number;
  price: number | string; // preço unitário no momento do pedido
  subtotal: number | string; // quantidade x preço (calculado pela API)
}

export interface OrderDTO {
  id: string;
  createdAt: string;
  status: OrderStatus;
  total: number | string; // soma dos subtotais (calculado pela API)
  items: OrderItemDTO[];
  // Presente em GET /orders (Kanban); ausente quando o pedido vem dentro da comanda
  guestCheck?: {
    id: string;
    status: string;
    createdAt: string;
    spot: SpotDTO;
  };
}
