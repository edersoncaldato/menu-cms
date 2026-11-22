import { CircleAlert, RotateCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type ErrorStateProps = {
    message?: string;
    onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
    return (
        <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>Não foi possível carregar os dados</AlertTitle>
            <AlertDescription>
                <p>{message ?? "Verifique se a API está no ar e tente novamente."}</p>
                <Button variant="outline" size="sm" className="mt-3" onClick={() => onRetry()}>
                    <RotateCw /> Tentar novamente
                </Button>
            </AlertDescription>
        </Alert>
    );
}
