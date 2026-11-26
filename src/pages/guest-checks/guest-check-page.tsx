import { Link } from "react-router-dom";
import { ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/common/page-header";
import { DataTableCard } from "@/components/common/data-table-card";
import { LoadingState } from "@/components/common/loading-state";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";
import { formatCurrency, formatDateTime, getGuestCheckTotal } from "@/lib/format";
import { useOpenedGuestChecks } from "@/assets/cases/guest-checks/hooks/use-guest-checks";

// Somente leitura: comandas são abertas automaticamente no 1º pedido da mesa
export function GuestCheckPage() {
    const { data: guestChecks = [], isLoading, isError, refetch } = useOpenedGuestChecks();

    function renderContent() {
        if (isLoading) return <LoadingState />;
        if (isError) return <ErrorState onRetry={refetch} />;
        if (guestChecks.length === 0) return <EmptyState message="Nenhuma comanda aberta" />;
        return (
            <DataTableCard>
                <TableHeader>
                    <TableRow>
                        <TableHead>Mesa</TableHead>
                        <TableHead>Abertura</TableHead>
                        <TableHead className="text-right">Pedidos</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                        <TableHead className="w-36 text-right">Ações</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {guestChecks.map((guestCheck) => (
                        <TableRow key={guestCheck.id}>
                            <TableCell className="font-medium">{guestCheck.spot.name}</TableCell>
                            <TableCell>{formatDateTime(guestCheck.createdAt)}</TableCell>
                            <TableCell className="text-right tabular-nums">{guestCheck.orders.length}</TableCell>
                            <TableCell className="text-right tabular-nums">
                                {formatCurrency(getGuestCheckTotal(guestCheck))}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    render={<Link to={`/comandas/${guestCheck.id}`} />}
                                    nativeButton={false}
                                >
                                    <ReceiptText /> Ver pedidos
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </DataTableCard>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <PageHeader title="Comandas abertas" />
            {renderContent()}
        </div>
    );
}
