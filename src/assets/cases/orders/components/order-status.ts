import type { OrderStatus } from "../dtos/order.dto";

// Configuração de UI (permitida pela constituição, P1): rótulo e cor de cada status.
// Para adicionar um novo status basta incluir uma linha aqui (e no enum do backend).
export const ORDER_STATUS: Record<OrderStatus, { label: string; className: string }> = {
  NEW: { label: "Novo", className: "bg-blue-100 text-blue-800" },
  PREPARING: { label: "Em preparo", className: "bg-amber-100 text-amber-800" },
  READY: { label: "Pronto", className: "bg-green-100 text-green-800" },
  DELIVERED: { label: "Entregue", className: "bg-slate-200 text-slate-700" },
};

export const ORDER_STATUS_LIST = Object.keys(ORDER_STATUS) as OrderStatus[];
