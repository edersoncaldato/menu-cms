import { NavLink } from "react-router-dom";
import { cn } from "cn";
import { Columns3, LayoutList, MapPin, ReceiptText, Utensils } from "lucide-react";

// Itens do menu lateral (configuração de navegação, não dado de negócio)
const menu = [
    { to: "/comandas", label: "Comandas", icon: ReceiptText },
    { to: "/kanban", label: "Kanban", icon: Columns3 },
    { to: "/categorias", label: "Categorias", icon: LayoutList },
    { to: "/produtos", label: "Produtos", icon: Utensils },
    { to: "/mesas", label: "Mesas", icon: MapPin },
];

// Mesmo visual do CategoryNav do cardápio
export function MenuNav() {
    return (
        <nav className="w-full">
        <ul className="overflow-hidden rounded-xl border border-border/70 bg-transparent">
        {menu.map(({ to, label, icon: Icon }) => (<li key={to} className="relative">
            {/* NavLink troca de página sem recarregar e informa se o item está ativo */}
            <NavLink to={to}
            className={({ isActive }) => cn('relative flex w-full gap-3 items-center px-5 py-5',
            'font-menu text-lg font-semibold uppercase tracking-tight border-2',
            'border-transparent transition-colors duration-200 hover:z-10 hover:text-[#B86A2C]',
            isActive ? ['border-[#B86A2C]', 'bg-primary/5', 'text-[#B86A2C]']
            : ['text-foreground border-b-border/60'])}>
            <Icon className="size-10 text-brand" />
            <span className="leading-tight">{label}</span>
            </NavLink></li>))}
        </ul>
        </nav>
    )
}
