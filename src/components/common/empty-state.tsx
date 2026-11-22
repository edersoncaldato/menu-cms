import { Inbox } from "lucide-react";
import { Alert, AlertTitle } from "@/components/ui/alert";

type EmptyStateProps = {
    message: string;
};

export function EmptyState({ message }: EmptyStateProps) {
    return (
        <Alert>
            <Inbox />
            <AlertTitle>{message}</AlertTitle>
        </Alert>
    );
}
