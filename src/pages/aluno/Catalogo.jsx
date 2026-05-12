import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { trilhas } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

const categorias = ["Todos", "Graduação", "Pós-Graduação", "Cursos Livres"];

const nivelTone = {
  INICIANTE: "ok",
  INTERMEDIÁRIO: "warn",
  AVANÇADO: "bad",
  ESPECIALIZAÇÃO: "accent",
};

export default function AlunoCatalogo() {
  const [cat, setCat] = useState("Todos");
  const [query, setQuery] = useState("");

  const filtered = trilhas.filter((t) => {
    const okCat = cat === "Todos" || t.categoria === cat;
    const okQ = [t.titulo, t.descricao].join(" ").toLowerCase().includes(query.toLowerCase());
    return okCat && okQ;
  });

  return (
    <div>
      <PageHeader
        title="Catálogo Acadêmico"
        subtitle="Explore todas as trilhas disponíveis e inscreva-se"
      />

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar trilhas..."
            className="pl-9 h-11"
          />
        </div>
        <div className="flex gap-1 p-1 rounded-full border border-line bg-bg-surface/60 overflow-x-auto">
          {categorias.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap",
                cat === c ? "bg-bg-raised text-ink" : "text-ink-muted hover:text-ink"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <Link
            key={t.id}
            to={`/aluno/catalogo/${t.id}`}
            className="klass-card p-5 hover:border-line-strong transition-all group flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <Badge tone={nivelTone[t.nivel] || "brand"} size="sm">
                {t.nivel}
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-ink-dim">
                <Clock size={11} />
                {t.horas}h
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-2 leading-tight">{t.titulo}</h3>
            <p className="text-sm text-ink-muted leading-relaxed line-clamp-3 mb-4 flex-1">
              {t.descricao}
            </p>
            <div className="pt-4 border-t border-line">
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-dim">{t.categoria}</span>
                <span className="text-brand-soft inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Ver matriz <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-sm text-ink-muted py-12">
          Nenhuma trilha encontrada com esses filtros.
        </p>
      )}
    </div>
  );
}
