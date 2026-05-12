import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, GraduationCap, Briefcase, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KlassLogo } from "@/components/KlassLogo";
import { cn } from "@/lib/utils";

const personas = [
  { key: "aluno", label: "Aluno", icon: GraduationCap, to: "/aluno/inicio", color: "#00A63E" },
  { key: "professor", label: "Professor", icon: Briefcase, to: "/professor/dashboard", color: "#8B5CF6" },
  { key: "admin", label: "Gestor", icon: ShieldCheck, to: "/admin/dashboard", color: "#155DFC" },
];

export default function Login() {
  const [mode, setMode] = useState("entrar");
  const [persona, setPersona] = useState("aluno");
  const nav = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const p = personas.find((x) => x.key === persona);
    nav(p.to);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] hero-glow pointer-events-none" />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex">
            <KlassLogo />
          </Link>
          <p className="text-sm text-ink-muted mt-4">
            {mode === "entrar"
              ? "Entre na plataforma para continuar sua jornada"
              : "Crie sua conta para acessar o Klass"}
          </p>
        </div>

        <div className="klass-card p-6 md:p-7">
          {/* Tabs */}
          <div className="flex p-1 mb-6 rounded-md bg-bg-base border border-line">
            {["entrar", "cadastrar"].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={cn(
                  "flex-1 py-2 rounded text-sm font-medium transition-all capitalize",
                  mode === m
                    ? "bg-bg-raised text-ink shadow-sm"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {m === "entrar" ? "Entrar" : "Cadastrar"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "cadastrar" && (
              <Field label="Nome completo" icon={User}>
                <Input placeholder="Seu nome" className="pl-9" />
              </Field>
            )}
            <Field label="E-mail" icon={Mail}>
              <Input
                type="email"
                placeholder="voce@klass.edu"
                defaultValue={mode === "entrar" ? "gabriel.silva@klass.edu" : ""}
                className="pl-9"
              />
            </Field>
            <Field label="Senha" icon={Lock}>
              <Input
                type="password"
                placeholder="••••••••"
                defaultValue={mode === "entrar" ? "••••••••" : ""}
                className="pl-9"
              />
            </Field>

            {mode === "entrar" && (
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-ink-muted">
                  <input type="checkbox" className="accent-brand" defaultChecked />
                  Lembrar-me
                </label>
                <a href="#" className="text-brand-soft hover:text-brand">
                  Esqueceu a senha?
                </a>
              </div>
            )}

            {/* Persona switcher (demo) */}
            <div className="pt-2">
              <p className="text-[10px] uppercase tracking-wider text-ink-dim mb-2">
                Acessar como (demo)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {personas.map((p) => {
                  const PIcon = p.icon;
                  const active = persona === p.key;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setPersona(p.key)}
                      className={cn(
                        "flex flex-col items-center gap-1 p-2.5 rounded border transition-all",
                        active
                          ? "border-brand bg-brand-bg"
                          : "border-line bg-bg-base hover:border-line-strong"
                      )}
                    >
                      <PIcon
                        size={16}
                        style={{ color: active ? p.color : "#9F9FA9" }}
                      />
                      <span
                        className={cn(
                          "text-[11px]",
                          active ? "text-ink" : "text-ink-muted"
                        )}
                      >
                        {p.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
              {mode === "entrar" ? "Acessar Klass" : "Criar conta"}
              <ArrowRight size={16} />
            </Button>
          </form>

          <div className="text-center text-xs text-ink-dim mt-6">
            Ao continuar você concorda com nossos{" "}
            <a href="#" className="text-ink-muted hover:text-ink">
              Termos de Uso
            </a>{" "}
            e{" "}
            <a href="#" className="text-ink-muted hover:text-ink">
              Política de Privacidade
            </a>
            .
          </div>
        </div>

        <p className="text-center text-xs text-ink-dim mt-6">
          <Link to="/" className="hover:text-ink-muted">
            ← Voltar à landing
          </Link>
        </p>
      </div>
    </div>
  );
}

function Field({ label, icon: Icon, children }) {
  return (
    <div>
      <label className="text-xs font-medium text-ink-muted mb-1.5 block">{label}</label>
      <div className="relative">
        <Icon
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
        />
        {children}
      </div>
    </div>
  );
}
