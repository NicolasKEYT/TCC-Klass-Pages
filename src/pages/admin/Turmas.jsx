import { useState } from "react";
import { Calendar, User2 } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SearchBar } from "@/components/shared/SearchBar";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { turmasAdmin } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";

export default function AdminTurmas() {
  const [query, setQuery] = useState("");

  const filtered = turmasAdmin.filter((t) =>
    [t.codigo, t.categoria, t.professor].join(" ").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Gestão de Turmas" subtitle="Gerencie todas as turmas e seus status" />
      <SearchBar
        placeholder="Buscar turmas..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFilter={() => {}}
        addLabel="Adicionar"
        onAdd={() => {}}
      />

      <div className="space-y-3">
        {filtered.map((t) => {
          const ocupacao = Math.round((t.inscritos / t.vagas) * 100);
          const tone = ocupacao > 100 ? "bad" : ocupacao >= 90 ? "ok" : "brand";
          return (
            <Card key={t.id} className="p-5 hover:border-line-strong transition-colors">
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-ink-muted mb-1">{t.categoria}</p>
                    <h3 className="text-lg font-semibold leading-tight">{t.codigo}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <User2 size={12} />
                        Professor(a): <span className="text-ink">{t.professor}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} />
                        Início: <span className="text-ink">{formatDate(t.inicio)}</span>
                      </span>
                    </div>
                  </div>
                  <StatusBadge status={t.status} />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-ink-muted">
                      {t.inscritos} inscritos / {t.vagas} vagas
                    </span>
                    <span className="text-ink-muted">{ocupacao}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${
                        tone === "bad" ? "bg-bad" : tone === "ok" ? "bg-ok-soft" : "bg-brand"
                      }`}
                      style={{ width: `${Math.min(100, ocupacao)}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
