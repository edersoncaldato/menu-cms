import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";

type DataTableCardProps = {
    children: ReactNode;
};

export function DataTableCard({ children }: DataTableCardProps) {
    return (
        <Card className="p-4">
            <Table>{children}</Table>
        </Card>
    );
}
