import { useState } from "react";
import { MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SearchBar } from "@/components/shared/SearchBar";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { baseAlunos } from "@/lib/mockData";

export default function AdminAlunos() {
  const [query, setQuery] = useState("");
  const filtered = baseAlunos.filter((a) =>
    [a.nome, a.email].join(" ").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Base de Alunos" subtitle="Gerencie estudantes matriculados" />
      <SearchBar
        placeholder="Buscar alunos..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFilter={() => {}}
        addLabel="Adicionar"
      />

      <Card className="overflow-hidden">
        {/* Desktop table */}
        <div className="hidden md:block">
          <div className="grid grid-cols-[1.5fr_1.5fr_2fr_1fr_40px] gap-4 px-5 py-3 text-[10px] uppercase tracking-wider text-ink-dim border-b border-line">
            <div>Aluno</div>
            <div>Email</div>
            <div>Trilhas</div>
            <div>Status</div>
            <div></div>
          </div>
          {filtered.map((a) => (
            <div
              key={a.id}
              className="grid grid-cols-[1.5fr_1.5fr_2fr_1fr_40px] gap-4 px-5 py-3 items-center border-b border-line last:border-b-0 hover:bg-bg-raised/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Avatar name={a.nome} bg={a.avatarBg} size="sm" />
                <span className="text-sm font-medium">{a.nome}</span>
              </div>
              <div className="text-sm text-ink-muted truncate">{a.email}</div>
              <div className="flex flex-wrap gap-1.5">
                {a.trilhas.length === 0 ? (
                  <span className="text-xs text-ink-dim italic">Sem trilhas</span>
                ) : (
                  <>
                    {a.trilhas.slice(0, 2).map((t) => (
                      <Badge key={t} tone="brand" size="sm">
                        {t}
                      </Badge>
                    ))}
                    {a.extras > 0 && (
                      <Badge tone="neutral" size="sm">
                        +{a.extras}
                      </Badge>
                    )}
                  </>
                )}
              </div>
              <div>
                <StatusBadge status={a.status} />
              </div>
              <button className="text-ink-faint hover:text-ink p-1 rounded hover:bg-bg-raised">
                <MoreVertical size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-line">
          {filtered.map((a) => (
            <div key={a.id} className="p-4 flex items-start gap-3">
              <Avatar name={a.nome} bg={a.avatarBg} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-sm">{a.nome}</p>
                  <StatusBadge status={a.status} size="sm" />
                </div>
                <p className="text-xs text-ink-muted truncate">{a.email}</p>
                {a.trilhas.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {a.trilhas.slice(0, 2).map((t) => (
                      <Badge key={t} tone="brand" size="sm">
                        {t}
                      </Badge>
                    ))}
                    {a.extras > 0 && <Badge tone="neutral" size="sm">+{a.extras}</Badge>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-xs text-ink-muted">
          Mostrando <span className="text-ink font-semibold">1-{filtered.length}</span> de{" "}
          <span className="text-ink font-semibold">{filtered.length}</span> alunos
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            <ChevronLeft size={14} />
            Anterior
          </Button>
          <Button variant="primary" size="sm" className="min-w-[36px]">
            1
          </Button>
          <Button variant="outline" size="sm" disabled>
            Próximo
            <ChevronRight size={14} />
          </Button>
        </div>
      </div>
    </div>
  );
}
