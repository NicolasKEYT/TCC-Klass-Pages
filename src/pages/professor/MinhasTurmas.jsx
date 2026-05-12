import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { TurmaCard } from "@/components/shared/TurmaCard";
import { Input } from "@/components/ui/input";
import { turmasProfessor } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const filtros = [
  { key: "todas", label: "Todas" },
  { key: "ativa", label: "Ativa" },
  { key: "concluida", label: "Concluída" },
  { key: "futura", label: "Futura" },
];

export default function ProfessorMinhasTurmas() {
  const [filtro, setFiltro] = useState("todas");
  const [query, setQuery] = useState("");

  const filtered = turmasProfessor.filter((t) => {
    const matchFiltro = filtro === "todas" || t.status === filtro;
    const matchQuery = [t.codigo, t.titulo].join(" ").toLowerCase().includes(query.toLowerCase());
    return matchFiltro && matchQuery;
  });

  return (
    <div>
      <Link
        to="/professor/dashboard"
        className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink mb-2"
      >
        <ArrowLeft size={12} />
        Voltar ao dashboard
      </Link>
      <PageHeader title="Minhas Turmas" subtitle="Gerencie todas as suas turmas em um só lugar" />

      {/* Search + filter bar */}
      <div className="klass-card p-2 mb-6 flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por turma ou trilha..."
            className="pl-9 h-10 border-0 bg-transparent focus:bg-bg-base"
          />
        </div>
        <div className="flex gap-1 p-0.5 rounded bg-bg-base/60">
          {filtros.map((f) => (
            <button
              key={f.key}
              onClick={() => setFiltro(f.key)}
              className={cn(
                "px-3 py-1.5 rounded text-xs font-medium transition-colors",
                filtro === f.key
                  ? "bg-accent text-white"
                  : "text-ink-muted hover:text-ink"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <TurmaCard
            key={t.id}
            turma={t}
            action={t.status === "concluida" ? "ver" : "gerenciar"}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-sm text-ink-muted py-12">
          Nenhuma turma encontrada com esses filtros.
        </p>
      )}
    </div>
  );
}
