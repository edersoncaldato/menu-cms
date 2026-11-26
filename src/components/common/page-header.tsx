import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type PageHeaderProps = {
    title: string;
    // Quando informado, mostra o botão padrão de adicionar
    actionLabel?: string;
    onAction?: () => void;
};

export function PageHeader({ title, actionLabel, onAction }: PageHeaderProps) {
    return (
        <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold uppercase">{title}</h2>
            {actionLabel && onAction && (
                <Button size="lg" onClick={onAction}>
                    <Plus /> {actionLabel}
                </Button>
            )}
        </div>
    );
}
