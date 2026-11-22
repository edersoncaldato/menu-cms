import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useCreateSpot, useUpdateSpot } from "../hooks/use-hook";
import type { SpotDTO } from "../dtos/spot.dto";

type SpotFormDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    spot?: SpotDTO | null;
};

export function SpotFormDialog({ open, onOpenChange, spot }: SpotFormDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                {open && <SpotForm key={spot?.id ?? "new"} spot={spot} onDone={() => onOpenChange(false)} />}
            </DialogContent>
        </Dialog>
    );
}

function SpotForm({ spot, onDone }: { spot?: SpotDTO | null; onDone: () => void }) {
    const [name, setName] = useState(spot?.name ?? "");
    const [active, setActive] = useState(spot?.active ?? true);
    const [error, setError] = useState<string>();
    const createMutation = useCreateSpot();
    const updateMutation = useUpdateSpot();
    const isPending = createMutation.isPending || updateMutation.isPending;

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (!name.trim()) {
            setError("Informe o nome da mesa");
            return; // não chama a API
        }
        setError(undefined);

        const data = { name: name.trim(), active };
        if (spot) {
            updateMutation.mutate({ id: spot.id, data }, { onSuccess: onDone });
        } else {
            createMutation.mutate(data, { onSuccess: onDone });
        }
    }

    return (
        <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
            <DialogHeader>
                <DialogTitle>{spot ? "Editar mesa" : "Nova mesa"}</DialogTitle>
            </DialogHeader>

            <div className="grid gap-2">
                <Label htmlFor="spot-name">Nome *</Label>
                <Input
                    id="spot-name"
                    placeholder="Ex.: Mesa 01"
                    value={name}
                    maxLength={60}
                    aria-invalid={!!error}
                    onChange={(e) => setName(e.target.value)}
                />
                {error && <p className="text-sm text-destructive">{error}</p>}
            </div>

            {/* A API sempre cadastra a mesa como ativa: a situação só aparece na edição */}
            {spot && (
                <div className="flex items-center gap-3">
                    <Switch id="spot-active" checked={active} onCheckedChange={setActive} />
                    <Label htmlFor="spot-active">Ativa</Label>
                </div>
            )}

            <DialogFooter>
                <Button type="submit" disabled={isPending}>
                    {isPending ? "Salvando..." : "Salvar"}
                </Button>
            </DialogFooter>
        </form>
    );
}
