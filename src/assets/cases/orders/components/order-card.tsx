import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { ORDER_STATUS, ORDER_STATUS_LIST } from "./order-status";
import { useUpdateOrderStatus } from "../hooks/use-orders";
import type { OrderDTO, OrderStatus } from "../dtos/order.dto";

const statusItems = ORDER_STATUS_LIST.map((status) => ({ value: status, label: ORDER_STATUS[status].label }));

type OrderCardProps = {
    order: OrderDTO;
    number: number;
};

export function OrderCard({ order, number }: OrderCardProps) {
    const updateStatus = useUpdateOrderStatus();
    const status = ORDER_STATUS[order.status];

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-3">
                    Pedido #{number} <Badge className={status.className}>{status.label}</Badge>
                </CardTitle>
                <CardDescription>Feito em {formatDateTime(order.createdAt)}</CardDescription>
                <CardAction>
                    {/* Sem useState: o valor exibido é SEMPRE o do servidor (order.status).
              Se a API falhar, a invalidação recarrega e o select volta sozinho. */}
                    <Select
                        items={statusItems}
                        value={order.status}
                        disabled={updateStatus.isPending}
                        onValueChange={(value) => {
                            if (value && value !== order.status) {
                                updateStatus.mutate({ id: order.id, status: value as OrderStatus });
                            }
                        }}
                    >
                        <SelectTrigger className="w-36 bg-background" aria-label="Alterar status">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {statusItems.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </CardAction>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Produto</TableHead>
                            <TableHead className="text-right">Qtd.</TableHead>
                            <TableHead className="text-right">Preço unit.</TableHead>
                            <TableHead className="text-right">Subtotal</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {order.items.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>{item.product.name}</TableCell>
                                <TableCell className="text-right tabular-nums">{item.quantity}</TableCell>
                                <TableCell className="text-right tabular-nums">{formatCurrency(item.price)}</TableCell>
                                <TableCell className="text-right tabular-nums">
                                    {formatCurrency(item.subtotal)}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
            <CardFooter className="justify-end gap-2 font-semibold">
                Total do pedido: <span className="tabular-nums">{formatCurrency(order.total)}</span>
            </CardFooter>
        </Card>
    );
}
