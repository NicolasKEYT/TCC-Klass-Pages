import { Outlet, Link, useLocation } from "react-router-dom";
import { KlassLogo } from "@/components/KlassLogo";
import { Button } from "@/components/ui/button";

export default function PublicLayout() {
  const location = useLocation();
  const onLoginPage = location.pathname === "/login";
  return (
    <div className="min-h-screen flex flex-col">
      <header className="absolute top-0 inset-x-0 z-30 border-b border-line/40 bg-bg-base/60 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/">
            <KlassLogo />
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#arquitetura" className="text-sm text-ink-muted hover:text-ink transition-colors">
              Arquitetura
            </a>
            <a href="#modulos" className="text-sm text-ink-muted hover:text-ink transition-colors">
              Módulos
            </a>
            <a href="#documentacao" className="text-sm text-ink-muted hover:text-ink transition-colors">
              Documentação
            </a>
          </nav>
          <div className="flex items-center gap-2">
            {!onLoginPage && (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Entrar
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="primary" size="sm" className="rounded-full px-4">
                    Cadastrar
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main key={location.pathname} className="flex-1 animate-fade-in">
        <Outlet />
      </main>
    </div>
  );
}
