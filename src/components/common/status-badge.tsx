import { Badge } from "@/components/ui/badge";

type StatusBadgeProps = {
    active: boolean;
    // "feminine" → Ativa/Inativa (categoria, mesa); "masculine" → Ativo/Inativo (produto)
    gender?: "feminine" | "masculine";
};

export function StatusBadge({ active, gender = "feminine" }: StatusBadgeProps) {
    const suffix = gender === "feminine" ? "a" : "o";
    return active ? (
        <Badge className="bg-green-100 text-green-800">Ativ{suffix}</Badge>
    ) : (
        <Badge className="bg-slate-200 text-slate-700">Inativ{suffix}</Badge>
    );
}
