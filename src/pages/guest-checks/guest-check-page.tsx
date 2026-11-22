import { Link } from "react-router-dom";
import { ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
            <Card className="p-2">
                <Table>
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
                </Table>
            </Card>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-semibold uppercase">Comandas abertas</h2>
            {renderContent()}
        </div>
    );
}
