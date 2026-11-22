import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LoadingState } from "@/components/common/loading-state";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";
import { formatCurrency, formatDateTime, getGuestCheckTotal } from "@/lib/format";
import { useGuestCheck } from "@/assets/cases/guest-checks/hooks/use-guest-checks";
import { OrderCard } from "@/assets/cases/orders/components/order-card";

export function GuestCheckDetailPage() {
    // O id vem da URL: recarregar a página (F5) busca tudo de novo na API
    const { id = "" } = useParams();
    const { data: guestCheck, isLoading, isError, refetch } = useGuestCheck(id);

    function renderContent() {
        if (isLoading) return <LoadingState />;
        if (isError || !guestCheck)
            return <ErrorState message="Comanda não encontrada ou API indisponível." onRetry={refetch} />;

        return (
            <div className="flex flex-col gap-6">
                <Card>
                    <CardContent className="grid gap-4 sm:grid-cols-3">
                        <Info label="Mesa" value={guestCheck.spot.name} />
                        <Info label="Abertura" value={formatDateTime(guestCheck.createdAt)} />
                        <Info label="Total" value={formatCurrency(getGuestCheckTotal(guestCheck))} />
                    </CardContent>
                </Card>

                <h2 className="font-menu text-xl font-semibold uppercase">Pedidos</h2>
                {guestCheck.orders.length === 0 ? (
                    <EmptyState message="Esta comanda ainda não tem pedidos" />
                ) : (
                    guestCheck.orders.map((order, index) => (
                        <OrderCard key={order.id} order={order} number={index + 1} />
                    ))
                )}
            </div>
        );
    }

    return (
        <>
            <div className="mb-6 flex items-center gap-3">
                <Button
                    variant="ghost"
                    size="icon"
                    render={<Link to="/comandas" />}
                    nativeButton={false}
                    aria-label="Voltar"
                >
                    <ArrowLeft />
                </Button>
                <h2 className="text-2xl font-semibold uppercase">Detalhe da comanda</h2>
            </div>
            {renderContent()}
        </>
    );
}

function Info({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-lg font-semibold">{value}</p>
        </div>
    );
}
