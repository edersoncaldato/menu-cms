import { Skeleton } from "@/components/ui/skeleton";

type LoadingStateProps = {
    rows?: number;
};

export function LoadingState({ rows = 5 }: LoadingStateProps) {
    return (
        <div className="flex flex-col gap-3" aria-busy="true" aria-label="Carregando">
            {Array.from({ length: rows }).map((_, index) => (
                <Skeleton key={index} className="h-12 w-full" />
            ))}
        </div>
    );
}
