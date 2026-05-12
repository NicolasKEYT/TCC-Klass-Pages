import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, GraduationCap, Briefcase, ShieldCheck, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const personas = [
  {
    key: "aluno",
    label: "Aluno",
    sub: "Gabriel Neman Silva",
    icon: GraduationCap,
    to: "/aluno/inicio",
    color: "#00A63E",
  },
  {
    key: "professor",
    label: "Professor",
    sub: "Carlos Eduardo",
    icon: Briefcase,
    to: "/professor/dashboard",
    color: "#8B5CF6",
  },
  {
    key: "admin",
    label: "Gestor",
    sub: "Admin User",
    icon: ShieldCheck,
    to: "/admin/dashboard",
    color: "#155DFC",
  },
];

export function PersonaSwitcher({ current = "admin" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const nav = useNavigate();

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const currentPersona = personas.find((p) => p.key === current) || personas[2];
  const Icon = currentPersona.icon;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 h-9 px-3 rounded border border-line bg-bg-surface/80 hover:bg-bg-raised text-xs font-medium text-ink transition-colors"
        aria-label="Alternar persona"
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: currentPersona.color }}
        />
        <Icon size={14} className="text-ink-muted" />
        <span className="hidden md:inline">{currentPersona.label}</span>
        <ChevronDown size={14} className="text-ink-faint" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-lg border border-line bg-bg-surface shadow-card overflow-hidden z-50 animate-fade-in">
          <div className="px-3 py-2 text-[10px] uppercase tracking-wider text-ink-dim border-b border-line">
            Alternar visão · demo
          </div>
          <div className="py-1">
            {personas.map((p) => {
              const PIcon = p.icon;
              const active = p.key === current;
              return (
                <button
                  key={p.key}
                  onClick={() => {
                    setOpen(false);
                    nav(p.to);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm hover:bg-bg-raised transition-colors",
                    active && "bg-bg-raised"
                  )}
                >
                  <div
                    className="w-7 h-7 rounded flex items-center justify-center shrink-0"
                    style={{ background: `${p.color}22`, color: p.color }}
                  >
                    <PIcon size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-ink leading-tight">{p.label}</p>
                    <p className="text-xs text-ink-dim leading-tight truncate">{p.sub}</p>
                  </div>
                  {active && (
                    <span className="text-[10px] text-brand-soft font-medium">atual</span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="border-t border-line">
            <button
              onClick={() => {
                setOpen(false);
                nav("/");
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm text-ink-muted hover:bg-bg-raised hover:text-ink transition-colors"
            >
              <LogOut size={14} />
              Voltar à landing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
