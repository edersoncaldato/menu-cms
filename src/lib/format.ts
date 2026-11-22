import type { GuestCheckDTO } from "@/assets/cases/guest-checks/dtos/guest-check.dto";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const dateTime = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
});

const time = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });

// A API devolve campos numeric do Postgres como string ("6.50"), por isso o Number()
export function formatCurrency(value: number | string) {
    return currency.format(Number(value));
}

// Resultado: "22/11/2026 14:30"
export function formatDateTime(iso: string) {
    return dateTime.format(new Date(iso)).replace(",", "");
}

// Resultado: "14:30"
export function formatTime(iso: string) {
    return time.format(new Date(iso));
}

// A API não devolve o total da comanda: somamos o total de cada pedido
export function getGuestCheckTotal(guestCheck: GuestCheckDTO) {
    return guestCheck.orders.reduce((sum, order) => sum + Number(order.total), 0);
}
