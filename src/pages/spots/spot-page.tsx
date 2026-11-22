import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
            <Card className="p-2">
                <Table>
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
                                    {spot.active ? (
                                        <Badge className="bg-green-100 text-green-800">Ativa</Badge>
                                    ) : (
                                        <Badge className="bg-slate-200 text-slate-700">Inativa</Badge>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Editar"
                                        onClick={() => openForm(spot)}
                                    >
                                        <Pencil />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Excluir"
                                        onClick={() => setDeleting(spot)}
                                    >
                                        <Trash2 className="text-destructive" />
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
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold uppercase">Mesas</h2>
                <Button onClick={() => openForm(null)}>
                    <Plus /> Nova mesa
                </Button>
            </div>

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
