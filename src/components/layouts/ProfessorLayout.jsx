import { Outlet, NavLink, useLocation } from "react-router-dom";
import { KlassLogo } from "@/components/KlassLogo";
import { Avatar } from "@/components/ui/avatar";
import { usuarioAtual } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { PersonaSwitcher } from "@/components/PersonaSwitcher";

const nav = [
  { to: "/professor/dashboard", label: "Dashboard" },
  { to: "/professor/turmas", label: "Minhas Turmas" },
];

export default function ProfessorLayout() {
  const prof = usuarioAtual.professor;
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-bg-base/95 backdrop-blur-md border-b border-line">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
          <KlassLogo />
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-2 rounded text-sm font-medium transition-colors",
                    isActive
                      ? "text-ink"
                      : "text-ink-muted hover:text-ink"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <PersonaSwitcher current="professor" />
            <Avatar name={prof.nome} bg={prof.avatarBg} size="md" />
          </div>
        </div>
        {/* Mobile sub-nav */}
        <nav className="md:hidden border-t border-line flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex-1 text-center py-2.5 text-xs font-medium transition-colors border-b-2",
                  isActive
                    ? "border-brand text-ink"
                    : "border-transparent text-ink-muted"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main
        key={location.pathname}
        className="flex-1 max-w-[1200px] w-full mx-auto px-5 md:px-8 py-8 animate-fade-in"
      >
        <Outlet />
      </main>
    </div>
  );
}
