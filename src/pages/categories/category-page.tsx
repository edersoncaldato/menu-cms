import { useState } from "react";
import { Utensils } from "lucide-react";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/common/page-header";
import { DataTableCard } from "@/components/common/data-table-card";
import { StatusBadge } from "@/components/common/status-badge";
import { RowActions } from "@/components/common/row-actions";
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
            <DataTableCard>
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
                                <StatusBadge active={category.active} />
                            </TableCell>
                            <TableCell className="text-right">
                                <RowActions onEdit={() => openForm(category)} onDelete={() => setDeleting(category)} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </DataTableCard>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            <PageHeader title="Categorias" actionLabel="Nova categoria" onAction={() => openForm(null)} />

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
