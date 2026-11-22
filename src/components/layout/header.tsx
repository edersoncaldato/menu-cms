import logomarca from "@/assets/logomarca.svg"

export function Header() {
    return (
        <header className="bg-transparent text-brand-foreground">
            <div className="mx-auto flex w-full items-center justify-between px-6 py-4">
                <img src={logomarca} alt="Logo" className="h-auto w-48" />
                <span className="font-menu text-lg font-semibold uppercase tracking-tight text-brand">
                    Painel administrativo
                </span>
            </div>
        </header>
    )
}
