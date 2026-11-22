import { useState } from "react";
import { Leaf, Pencil, Plus, Sparkles, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LoadingState } from "@/components/common/loading-state";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmDeleteDialog } from "@/components/common/confirm-delete-dialog";
import { formatCurrency } from "@/lib/format";
import noProduct from "@/assets/no-product.svg";
import { useCategories } from "@/assets/cases/categories/hooks/use-category";
import { useAllProducts, useDeleteProduct } from "@/assets/cases/products/hooks/use-products";
import { ProductFormDialog } from "@/assets/cases/products/components/product-form-dialog";
import type { ProductDTO } from "@/assets/cases/products/dtos/product.dto";

const ALL = "all";

export function ProductAdminPage() {
    const { data: products = [], isLoading, isError, refetch } = useAllProducts();
    const { data: categories = [] } = useCategories();
    const deleteMutation = useDeleteProduct();

    // Decisão técnica: o filtro é feito no front. Uma única query fica em cache
    // e trocar de categoria é instantâneo, sem nova requisição.
    const [categoryFilter, setCategoryFilter] = useState<string>(ALL);
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<ProductDTO | null>(null);
    const [deleting, setDeleting] = useState<ProductDTO | null>(null);

    const filteredProducts =
        categoryFilter === ALL ? products : products.filter((product) => product.category?.id === categoryFilter);

    const filterOptions = [
        { value: ALL, label: "Todas" },
        ...categories.map((category) => ({ value: category.id, label: category.name })),
    ];

    function openForm(product: ProductDTO | null) {
        setEditing(product);
        setFormOpen(true);
    }

    function confirmDelete() {
        if (!deleting) return;
        deleteMutation.mutate(deleting.id, { onSuccess: () => setDeleting(null) });
    }

    function renderContent() {
        if (isLoading) return <LoadingState />;
        if (isError) return <ErrorState onRetry={refetch} />;
        if (products.length === 0) return <EmptyState message="Nenhum produto cadastrado" />;
        if (filteredProducts.length === 0) return <EmptyState message="Nenhum produto nesta categoria" />;
        return (
            <Card className="p-2">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-20">Imagem</TableHead>
                            <TableHead>Nome</TableHead>
                            <TableHead>Categoria</TableHead>
                            <TableHead className="text-right">Preço</TableHead>
                            <TableHead>Vegetariano</TableHead>
                            <TableHead>Novidade</TableHead>
                            <TableHead>Situação</TableHead>
                            <TableHead className="w-28 text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredProducts.map((product) => (
                            <TableRow key={product.id}>
                                <TableCell>
                                    {/* Imagem ausente ou quebrada mostra o placeholder */}
                                    <img
                                        src={product.picture || noProduct}
                                        alt=""
                                        className="size-12 rounded-md bg-muted object-cover"
                                        onError={(event) => (event.currentTarget.src = noProduct)}
                                    />
                                </TableCell>
                                <TableCell className="font-medium">{product.name}</TableCell>
                                <TableCell>{product.category?.name ?? "—"}</TableCell>
                                <TableCell className="text-right tabular-nums">
                                    {formatCurrency(product.price)}
                                </TableCell>
                                <TableCell>
                                    {product.vegetarian && (
                                        <Badge className="bg-green-100 text-green-800">
                                            <Leaf /> Vegetariano
                                        </Badge>
                                    )}
                                </TableCell>
                                <TableCell>
                                    {product.isNew && (
                                        <Badge className="bg-orange-100 text-orange-800">
                                            <Sparkles /> Novidade
                                        </Badge>
                                    )}
                                </TableCell>
                                <TableCell>
                                    {product.active ? (
                                        <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                                    ) : (
                                        <Badge className="bg-slate-200 text-slate-700">Inativo</Badge>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Editar"
                                        onClick={() => openForm(product)}
                                    >
                                        <Pencil />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Excluir"
                                        onClick={() => setDeleting(product)}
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
                <h2 className="text-2xl font-semibold uppercase">Produtos</h2>
                <Button onClick={() => openForm(null)}>
                    <Plus /> Novo produto
                </Button>
            </div>

            <div className="flex items-center gap-3">
                <Label>Categoria</Label>
                <Select
                    items={filterOptions}
                    value={categoryFilter}
                    onValueChange={(value) => setCategoryFilter(value ?? ALL)}
                >
                    <SelectTrigger className="w-60 bg-background">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {filterOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {renderContent()}

            <ProductFormDialog open={formOpen} onOpenChange={setFormOpen} product={editing} />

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
