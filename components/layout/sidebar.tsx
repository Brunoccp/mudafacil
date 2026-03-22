"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Truck,
  LayoutDashboard,
  PackageOpen,
  PlusCircle,
  FileText,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/mudancas", label: "Minhas Mudanças", icon: PackageOpen },
  { href: "/dashboard/nova-mudanca", label: "Nova Mudança", icon: PlusCircle },
  { href: "/dashboard/cotacoes", label: "Cotações", icon: FileText },
  { href: "/settings/billing", label: "Configurações", icon: Settings },
];

export function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col bg-[rgb(var(--sidebar-background))] text-[rgb(var(--sidebar-foreground))]">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[rgb(var(--sidebar-border))]">
        <Truck className="h-7 w-7 text-primary" />
        <span className="text-xl font-bold tracking-tight">MudaFácil</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[rgb(var(--sidebar-accent))] text-[rgb(var(--sidebar-accent-foreground))]"
                  : "text-[rgb(var(--sidebar-foreground))]/70 hover:bg-[rgb(var(--sidebar-accent))] hover:text-[rgb(var(--sidebar-accent-foreground))]"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      {user && (
        <div className="border-t border-[rgb(var(--sidebar-border))] px-4 py-4 flex items-center gap-3">
          {user.image ? (
            <img
              src={user.image}
              alt={user.name ?? "Avatar"}
              className="h-8 w-8 rounded-full"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[rgb(var(--sidebar-accent))] text-xs font-bold">
              {(user.name ?? user.email ?? "U")[0].toUpperCase()}
            </div>
          )}
          <div className="flex flex-col min-w-0">
            {user.name && (
              <span className="text-sm font-medium truncate">{user.name}</span>
            )}
            {user.email && (
              <span className="text-xs text-[rgb(var(--sidebar-foreground))]/60 truncate">
                {user.email}
              </span>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
