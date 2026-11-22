import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useCreateCategory, useUpdateCategory } from "../hooks/use-category";
import type { CategoryDTO } from "../dtos/category.dto";

type CategoryFormDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    // Sem categoria = cadastro. Com categoria = edição.
    category?: CategoryDTO | null;
};

type FormValues = {
    name: string;
    icon: string;
    displayOrder: string;
    active: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

function toFormValues(category?: CategoryDTO | null): FormValues {
    return {
        name: category?.name ?? "",
        icon: category?.icon ?? "",
        displayOrder: String(category?.displayOrder ?? 0),
        active: category?.active ?? true,
    };
}

function validate(values: FormValues): FormErrors {
    const errors: FormErrors = {};
    if (!values.name.trim()) errors.name = "Informe o nome";
    const order = Number(values.displayOrder);
    if (values.displayOrder.trim() === "" || !Number.isInteger(order) || order < 0) {
        errors.displayOrder = "Informe um número inteiro maior ou igual a 0";
    }
    if (values.icon.trim() && !/^https?:\/\/.+/.test(values.icon.trim())) {
        errors.icon = "Informe uma URL válida (http/https)";
    }
    return errors;
}

export function CategoryFormDialog({ open, onOpenChange, category }: CategoryFormDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                {/* key: recria o formulário (e o estado) a cada categoria diferente */}
                {open && (
                    <CategoryForm key={category?.id ?? "new"} category={category} onDone={() => onOpenChange(false)} />
                )}
            </DialogContent>
        </Dialog>
    );
}

function CategoryForm({ category, onDone }: { category?: CategoryDTO | null; onDone: () => void }) {
    const [values, setValues] = useState<FormValues>(() => toFormValues(category));
    const [errors, setErrors] = useState<FormErrors>({});
    const createMutation = useCreateCategory();
    const updateMutation = useUpdateCategory();
    const isPending = createMutation.isPending || updateMutation.isPending;

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        const validation = validate(values);
        setErrors(validation);
        if (Object.keys(validation).length > 0) return; // não chama a API

        const data = {
            name: values.name.trim(),
            icon: values.icon.trim() || null,
            displayOrder: Number(values.displayOrder),
            active: values.active,
        };

        // Em caso de erro o diálogo continua aberto com os dados digitados
        if (category) {
            updateMutation.mutate({ id: category.id, data }, { onSuccess: onDone });
        } else {
            createMutation.mutate(data, { onSuccess: onDone });
        }
    }

    return (
        <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
            <DialogHeader>
                <DialogTitle>{category ? "Editar categoria" : "Nova categoria"}</DialogTitle>
            </DialogHeader>

            <div className="grid gap-2">
                <Label htmlFor="category-name">Nome *</Label>
                <Input
                    id="category-name"
                    value={values.name}
                    maxLength={60}
                    aria-invalid={!!errors.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            </div>

            <div className="grid gap-2">
                <Label htmlFor="category-icon">Ícone (URL)</Label>
                <Input
                    id="category-icon"
                    placeholder="https://..."
                    value={values.icon}
                    aria-invalid={!!errors.icon}
                    onChange={(e) => setValues({ ...values, icon: e.target.value })}
                />
                {errors.icon && <p className="text-sm text-destructive">{errors.icon}</p>}
            </div>

            <div className="grid gap-2">
                <Label htmlFor="category-order">Ordem de exibição *</Label>
                <Input
                    id="category-order"
                    type="number"
                    min={0}
                    step={1}
                    value={values.displayOrder}
                    aria-invalid={!!errors.displayOrder}
                    onChange={(e) => setValues({ ...values, displayOrder: e.target.value })}
                />
                {errors.displayOrder && <p className="text-sm text-destructive">{errors.displayOrder}</p>}
            </div>

            <div className="flex items-center gap-3">
                <Switch
                    id="category-active"
                    checked={values.active}
                    onCheckedChange={(checked) => setValues({ ...values, active: checked })}
                />
                <Label htmlFor="category-active">Ativa</Label>
            </div>

            <DialogFooter>
                <Button type="submit" disabled={isPending}>
                    {isPending ? "Salvando..." : "Salvar"}
                </Button>
            </DialogFooter>
        </form>
    );
}
