import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCategories } from "@/assets/cases/categories/hooks/use-category";
import { useCreateProduct, useUpdateProduct } from "../hooks/use-products";
import type { ProductDTO } from "../dtos/product.dto";

type ProductFormDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    // Sem produto = cadastro. Com produto = edição.
    product?: ProductDTO | null;
};

type FormValues = {
    name: string;
    description: string;
    price: string;
    picture: string;
    categoryId: string;
    vegetarian: boolean;
    isNew: boolean;
    active: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

function toFormValues(product?: ProductDTO | null): FormValues {
    return {
        name: product?.name ?? "",
        description: product?.description ?? "",
        price: product ? String(Number(product.price)) : "",
        picture: product?.picture ?? "",
        categoryId: product?.category?.id ?? "",
        vegetarian: product?.vegetarian ?? false,
        isNew: product?.isNew ?? false,
        active: product?.active ?? true,
    };
}

function validate(values: FormValues): FormErrors {
    const errors: FormErrors = {};
    if (!values.name.trim()) errors.name = "Informe o nome";
    if (!values.categoryId) errors.categoryId = "Selecione a categoria";

    const price = Number(values.price.replace(",", "."));
    if (values.price.trim() === "" || Number.isNaN(price) || price <= 0) {
        errors.price = "O preço deve ser maior que zero";
    } else if (Math.round(price * 100) !== price * 100) {
        errors.price = "Use no máximo 2 casas decimais";
    }

    if (values.picture.trim() && !/^https?:\/\/.+/.test(values.picture.trim())) {
        errors.picture = "Informe uma URL válida (http/https)";
    }
    return errors;
}

export function ProductFormDialog({ open, onOpenChange, product }: ProductFormDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                {open && (
                    <ProductForm key={product?.id ?? "new"} product={product} onDone={() => onOpenChange(false)} />
                )}
            </DialogContent>
        </Dialog>
    );
}

function ProductForm({ product, onDone }: { product?: ProductDTO | null; onDone: () => void }) {
    const [values, setValues] = useState<FormValues>(() => toFormValues(product));
    const [errors, setErrors] = useState<FormErrors>({});
    const createMutation = useCreateProduct();
    const updateMutation = useUpdateProduct();
    const isPending = createMutation.isPending || updateMutation.isPending;

    // Categorias vêm da API (nunca lista fixa). A API só aceita categorias ativas,
    // mas mantemos a categoria atual do produto na lista para exibi-la na edição.
    const { data: categories = [], isLoading: loadingCategories } = useCategories();
    const categoryOptions = categories
        .filter((category) => category.active || category.id === product?.category?.id)
        .map((category) => ({ value: category.id, label: category.name }));

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        const validation = validate(values);
        setErrors(validation);
        if (Object.keys(validation).length > 0) return; // não chama a API

        const data = {
            name: values.name.trim(),
            description: values.description.trim() || null,
            price: Number(values.price.replace(",", ".")),
            picture: values.picture.trim() || null,
            categoryId: values.categoryId,
            vegetarian: values.vegetarian,
            isNew: values.isNew,
            active: values.active,
        };

        if (product) {
            updateMutation.mutate({ id: product.id, data }, { onSuccess: onDone });
        } else {
            createMutation.mutate(data, { onSuccess: onDone });
        }
    }

    return (
        <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
            <DialogHeader>
                <DialogTitle>{product ? "Editar produto" : "Novo produto"}</DialogTitle>
            </DialogHeader>

            <div className="grid gap-2">
                <Label htmlFor="product-name">Nome *</Label>
                <Input
                    id="product-name"
                    value={values.name}
                    maxLength={60}
                    aria-invalid={!!errors.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            </div>

            <div className="grid gap-2">
                <Label htmlFor="product-description">Descrição</Label>
                <Textarea
                    id="product-description"
                    value={values.description}
                    onChange={(e) => setValues({ ...values, description: e.target.value })}
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="product-price">Preço (R$) *</Label>
                    <Input
                        id="product-price"
                        type="number"
                        min={0.01}
                        step={0.01}
                        value={values.price}
                        aria-invalid={!!errors.price}
                        onChange={(e) => setValues({ ...values, price: e.target.value })}
                    />
                    {errors.price && <p className="text-sm text-destructive">{errors.price}</p>}
                </div>

                <div className="grid gap-2">
                    <Label>Categoria *</Label>
                    <Select
                        items={categoryOptions}
                        value={values.categoryId || null}
                        onValueChange={(value) => setValues({ ...values, categoryId: value ?? "" })}
                        disabled={loadingCategories}
                    >
                        <SelectTrigger className="w-full" aria-invalid={!!errors.categoryId}>
                            <SelectValue placeholder={loadingCategories ? "Carregando..." : "Selecione"} />
                        </SelectTrigger>
                        <SelectContent>
                            {categoryOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.categoryId && <p className="text-sm text-destructive">{errors.categoryId}</p>}
                </div>
            </div>

            <div className="grid gap-2">
                <Label htmlFor="product-picture">Imagem (URL)</Label>
                <Input
                    id="product-picture"
                    placeholder="https://..."
                    value={values.picture}
                    aria-invalid={!!errors.picture}
                    onChange={(e) => setValues({ ...values, picture: e.target.value })}
                />
                {errors.picture && <p className="text-sm text-destructive">{errors.picture}</p>}
            </div>

            <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                    <Switch
                        id="product-vegetarian"
                        checked={values.vegetarian}
                        onCheckedChange={(checked) => setValues({ ...values, vegetarian: checked })}
                    />
                    <Label htmlFor="product-vegetarian">Vegetariano</Label>
                </div>
                <div className="flex items-center gap-3">
                    <Switch
                        id="product-new"
                        checked={values.isNew}
                        onCheckedChange={(checked) => setValues({ ...values, isNew: checked })}
                    />
                    <Label htmlFor="product-new">Novidade</Label>
                </div>
                <div className="flex items-center gap-3">
                    <Switch
                        id="product-active"
                        checked={values.active}
                        onCheckedChange={(checked) => setValues({ ...values, active: checked })}
                    />
                    <Label htmlFor="product-active">Ativo</Label>
                </div>
            </div>

            <DialogFooter>
                <Button type="submit" disabled={isPending}>
                    {isPending ? "Salvando..." : "Salvar"}
                </Button>
            </DialogFooter>
        </form>
    );
}
