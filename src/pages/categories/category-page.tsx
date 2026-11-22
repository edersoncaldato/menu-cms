import { useState } from "react";
import { Pencil, Plus, Trash2, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LoadingState } from "@/components/common/loading-state";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmDeleteDialog } from "@/components/common/confirm-delete-dialog";
import { useCategories, useDeleteCategory } from "@/assets/cases/categories/hooks/use-category";
import { CategoryFormDialog } from "@/assets/cases/categories/componets/category-form-dialog";
import type { CategoryDTO } from "@/assets/cases/categories/dtos/category.dto";

export function CategoryPage() {
    // A lista já vem ordenada pela API (ordem de exibição, depois nome)
    const { data: categories = [], isLoading, isError, refetch } = useCategories();
    const deleteMutation = useDeleteCategory();

    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<CategoryDTO | null>(null);
    const [deleting, setDeleting] = useState<CategoryDTO | null>(null);

    function openForm(category: CategoryDTO | null) {
        setEditing(category);
        setFormOpen(true);
    }

    function confirmDelete() {
        if (!deleting) return;
        deleteMutation.mutate(deleting.id, { onSuccess: () => setDeleting(null) });
    }

    function renderContent() {
        if (isLoading) return <LoadingState />;
        if (isError) return <ErrorState onRetry={refetch} />;
        if (categories.length === 0) return <EmptyState message="Nenhuma categoria cadastrada" />;
        return (
            <Card className="p-2">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-20">Ícone</TableHead>
                            <TableHead>Nome</TableHead>
                            <TableHead className="w-40">Ordem de exibição</TableHead>
                            <TableHead className="w-32">Situação</TableHead>
                            <TableHead className="w-28 text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {categories.map((category) => (
                            <TableRow key={category.id}>
                                <TableCell>
                                    {category.icon ? (
                                        <img src={category.icon} alt="" className="size-8" />
                                    ) : (
                                        <Utensils className="size-8 text-brand" />
                                    )}
                                </TableCell>
                                <TableCell className="font-medium">{category.name}</TableCell>
                                <TableCell>{category.displayOrder}</TableCell>
                                <TableCell>
                                    {category.active ? (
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
                                        onClick={() => openForm(category)}
                                    >
                                        <Pencil />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Excluir"
                                        onClick={() => setDeleting(category)}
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
                <h2 className="text-2xl font-semibold uppercase">Categorias</h2>
                <Button onClick={() => openForm(null)}>
                    <Plus /> Nova categoria
                </Button>
            </div>

            {renderContent()}

            <CategoryFormDialog open={formOpen} onOpenChange={setFormOpen} category={editing} />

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
