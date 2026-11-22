import {
    DndContext,
    PointerSensor,
    useDraggable,
    useDroppable,
    useSensor,
    useSensors,
    type DragEndEvent,
} from "@dnd-kit/core";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatTime } from "@/lib/format";
import { ORDER_STATUS, ORDER_STATUS_LIST } from "@/assets/cases/orders/components/order-status";
import { useOpenedOrders, useUpdateOrderStatus } from "@/assets/cases/orders/hooks/use-orders";
import type { OrderDTO, OrderStatus } from "@/assets/cases/orders/dtos/order.dto";
import { LoadingState } from "@/components/common/loading-state";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";

export function KanbanPage() {
    const { data: orders = [], isLoading, isError, refetch } = useOpenedOrders();

    function renderContent() {
        if (isLoading) return <LoadingState rows={4} />;
        if (isError) return <ErrorState onRetry={refetch} />;
        if (orders.length === 0) return <EmptyState message="Nenhum pedido em comandas abertas" />;
        return <KanbanBoard orders={orders} />;
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h2 className="text-2xl font-semibold uppercase">Kanban</h2>
                <p className="text-muted-foreground">Arraste o pedido para outra coluna para alterar o status</p>
            </div>
            {renderContent()}
        </div>
    );
}

function KanbanBoard({ orders }: { orders: OrderDTO[] }) {
    const updateStatus = useUpdateOrderStatus();
    // distance: só começa a arrastar depois de mover 5px (evita arrastar sem querer)
    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

    // Soltar o card numa coluna = gravar o novo status na API
    function handleDragEnd({ active, over }: DragEndEvent) {
        if (!over) return;
        const order = orders.find((o) => o.id === active.id);
        const newStatus = over.id as OrderStatus;
        if (order && order.status !== newStatus) {
            updateStatus.mutate({ id: order.id, status: newStatus });
        }
    }

    return (
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {ORDER_STATUS_LIST.map((status) => (
                    <KanbanColumn
                        key={status}
                        status={status}
                        // A coluna de cada card vem do status gravado no servidor
                        orders={orders.filter((order) => order.status === status)}
                    />
                ))}
            </div>
        </DndContext>
    );
}

function KanbanColumn({ status, orders }: { status: OrderStatus; orders: OrderDTO[] }) {
    const { setNodeRef, isOver } = useDroppable({ id: status });
    const config = ORDER_STATUS[status];

    return (
        // overflow-visible: o card arrastado não pode ser cortado pela coluna
        <Card
            ref={setNodeRef}
            size="sm"
            className={cn("min-h-80 overflow-visible transition-colors", isOver && "bg-accent ring-primary")}
        >
            <CardHeader className="flex items-center justify-between">
                <Badge className={config.className}>{config.label}</Badge>
                <span className="text-sm text-muted-foreground">{orders.length}</span>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
                {orders.map((order) => (
                    <KanbanCard key={order.id} order={order} />
                ))}
            </CardContent>
        </Card>
    );
}

function KanbanCard({ order }: { order: OrderDTO }) {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: order.id });
    const style = transform ? { transform: `translate(${transform.x}px, ${transform.y}px)` } : undefined;

    return (
        <Card
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            size="sm"
            className={cn(
                "cursor-grab touch-none bg-popover active:cursor-grabbing",
                isDragging && "relative z-10 opacity-80 shadow-lg",
            )}
        >
            <CardHeader className="flex items-center justify-between">
                <CardTitle>{order.guestCheck?.spot.name ?? "Mesa"}</CardTitle>
                <span className="text-sm text-muted-foreground">{formatTime(order.createdAt)}</span>
            </CardHeader>
            <CardContent>
                <ul>
                    {order.items.map((item) => (
                        <li key={item.id}>
                            {item.quantity}x {item.product.name}
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
