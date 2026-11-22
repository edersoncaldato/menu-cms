import type { OrderDTO } from "@/assets/cases/orders/dtos/order.dto";
import type { SpotDTO } from "@/assets/cases/spots/dtos/spot.dto";

// "Comanda" no CMS = GuestCheck na API
export interface GuestCheckDTO {
  id: string;
  createdAt: string; // data de abertura
  status: "OPENED" | "CLOSED";
  spot: SpotDTO;
  orders: OrderDTO[];
}
