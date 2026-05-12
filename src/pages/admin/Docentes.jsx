import { useState } from "react";
import { Mail } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { SearchBar } from "@/components/shared/SearchBar";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { docentes } from "@/lib/mockData";

export default function AdminDocentes() {
  const [query, setQuery] = useState("");
  const filtered = docentes.filter((d) =>
    [d.nome, d.email, d.especialidade].join(" ").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Corpo Docente" subtitle="Gerencie professores e instrutores" />
      <SearchBar
        placeholder="Buscar docentes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFilter={() => {}}
        addLabel="Adicionar"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((d) => (
          <Card key={d.id} className="p-5 hover:border-line-strong transition-colors flex flex-col">
            <div className="flex items-start gap-3 mb-4">
              <Avatar name={d.nome} bg={d.avatarBg} size="lg" />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-ink truncate">{d.nome}</h3>
                <a
                  href={`mailto:${d.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-ink-muted mt-0.5 hover:text-ink"
                >
                  <Mail size={11} />
                  {d.email}
                </a>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-[10px] uppercase tracking-wider text-ink-dim font-medium mb-1">
                Especialidade
              </p>
              <p className="text-sm">{d.especialidade}</p>
            </div>

            <div className="mt-auto pt-4 flex items-center justify-between border-t border-line">
              <StatusBadge status={d.status} />
              <span className="text-xs text-ink-muted">
                <span className="text-ink font-semibold">{d.turmasCount}</span> Turmas
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
