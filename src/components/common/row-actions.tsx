import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type RowActionsProps = {
    onEdit: () => void;
    onDelete: () => void;
};

export function RowActions({ onEdit, onDelete }: RowActionsProps) {
    return (
        <>
            <Button variant="ghost" size="icon-sm" aria-label="Editar" onClick={onEdit}>
                <Pencil />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Excluir" onClick={onDelete}>
                <Trash2 className="text-destructive" />
            </Button>
        </>
    );
}
