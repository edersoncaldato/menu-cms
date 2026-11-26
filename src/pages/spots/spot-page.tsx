import { useState } from "react";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/common/page-header";
import { DataTableCard } from "@/components/common/data-table-card";
import { StatusBadge } from "@/components/common/status-badge";
import { RowActions } from "@/components/common/row-actions";
import { LoadingState } from "@/components/common/loading-state";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmDeleteDialog } from "@/components/common/confirm-delete-dialog";
import { useDeleteSpot, useSpots } from "@/assets/cases/spots/hooks/use-hook";
import { SpotFormDialog } from "@/assets/cases/spots/components/spot-form-dialog";
import type { SpotDTO } from "@/assets/cases/spots/dtos/spot.dto";

export function SpotPage() {
    const { data: spots = [], isLoading, isError, refetch } = useSpots();
    const deleteMutation = useDeleteSpot();

    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<SpotDTO | null>(null);
    const [deleting, setDeleting] = useState<SpotDTO | null>(null);

    function openForm(spot: SpotDTO | null) {
        setEditing(spot);
        setFormOpen(true);
    }

    function confirmDelete() {
        if (!deleting) return;
        deleteMutation.mutate(deleting.id, { onSuccess: () => setDeleting(null) });
    }

    function renderContent() {
        if (isLoading) return <LoadingState />;
        if (isError) return <ErrorState onRetry={refetch} />;
        if (spots.length === 0) return <EmptyState message="Nenhuma mesa cadastrada" />;
        return (
            <DataTableCard>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead className="w-32">Situação</TableHead>
                        <TableHead className="w-28 text-right">Ações</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {spots.map((spot) => (
                        <TableRow key={spot.id}>
                            <TableCell className="font-medium">{spot.name}</TableCell>
                            <TableCell>
                                <StatusBadge active={spot.active} />
                            </TableCell>
                            <TableCell className="text-right">
                                <RowActions onEdit={() => openForm(spot)} onDelete={() => setDeleting(spot)} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </DataTableCard>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <PageHeader title="Mesas" actionLabel="Nova mesa" onAction={() => openForm(null)} />

            {renderContent()}

            <SpotFormDialog open={formOpen} onOpenChange={setFormOpen} spot={editing} />

            <ConfirmDeleteDialog
                open={!!deleting}
                onOpenChange={(open) => !open && setDeleting(null)}
                itemName={deleting?.name ?? ""}
                onConfirm={confirmDelete}
                isPending={deleteMutation.isPending}
            />
        </div>
    );
}
