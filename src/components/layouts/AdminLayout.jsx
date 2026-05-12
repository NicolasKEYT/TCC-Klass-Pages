import { useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  MapPin,
  GraduationCap,
  Users,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { KlassLogo } from "@/components/KlassLogo";
import { Avatar } from "@/components/ui/avatar";
import { usuarioAtual } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { PersonaSwitcher } from "@/components/PersonaSwitcher";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/turmas", label: "Gestão de Turmas", icon: BookOpen },
  { to: "/admin/trilhas", label: "Gestão de Trilhas", icon: MapPin },
  { to: "/admin/docentes", label: "Corpo Docente", icon: GraduationCap },
  { to: "/admin/alunos", label: "Base de Alunos", icon: Users },
];

function SidebarContent({ onNavigate }) {
  const admin = usuarioAtual.admin;
  return (
    <div className="flex flex-col h-full">
      <div className="p-5 pb-6">
        <KlassLogo />
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-colors",
                isActive
                  ? "bg-brand text-white"
                  : "text-ink-muted hover:text-ink hover:bg-bg-raised/60"
              )
            }
          >
            <Icon size={16} strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 space-y-1 border-t border-line">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium text-ink-muted hover:text-ink hover:bg-bg-raised/60 transition-colors">
          <Settings size={16} />
          Configurações
        </button>
        <div className="flex items-center gap-3 px-3 py-2.5">
          <Avatar name={admin.nome} bg={admin.avatarBg} size="md" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ink truncate">{admin.nome}</p>
            <p className="text-xs text-ink-dim truncate">{admin.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // close drawer on navigation
  const handleNavigate = () => setMobileOpen(false);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex w-64 shrink-0 border-r border-line bg-bg-base/95 backdrop-blur-md fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside
        className={cn(
          "lg:hidden fixed inset-y-0 left-0 w-72 z-50 bg-bg-base border-r border-line transition-transform",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent onNavigate={handleNavigate} />
      </aside>

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between px-4 h-14 border-b border-line bg-bg-base/95 backdrop-blur-md">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 -ml-2 rounded text-ink-muted hover:text-ink hover:bg-bg-raised"
            aria-label="Abrir menu"
          >
            <Menu size={20} />
          </button>
          <KlassLogo withText={false} />
          <PersonaSwitcher current="admin" />
        </header>

        {/* Persona Switcher desktop (canto superior direito) */}
        <div className="hidden lg:block absolute top-4 right-6 z-20">
          <PersonaSwitcher current="admin" />
        </div>

        <main
          key={location.pathname}
          className="flex-1 p-5 md:p-8 pt-6 md:pt-16 animate-fade-in max-w-[1400px] w-full"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
