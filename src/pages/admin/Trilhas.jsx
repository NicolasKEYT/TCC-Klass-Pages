import { useState } from "react";
import { ChevronUp, Plus, X, Trash2, Save } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { trilhas } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const nivelColor = {
  Ini: "brand",
  Int: "warn",
  Avç: "bad",
};

export default function AdminTrilhas() {
  const [selectedId, setSelectedId] = useState(trilhas[0].id);
  const [preReqs, setPreReqs] = useState(["Nenhum", "Ensino Médio"]);
  const trilha = trilhas.find((t) => t.id === selectedId);

  return (
    <div>
      <PageHeader
        title="Gestão de Trilhas"
        subtitle="CONFIGURAÇÃO DO PORTAL DO ALUNO"
        actions={
          <Button variant="accent">
            <Plus size={14} />
            NOVA TRILHA
          </Button>
        }
      />

      {/* Trilha selector chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        {trilhas.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedId(t.id)}
            className={cn(
              "px-3 py-1.5 rounded text-xs font-medium transition-colors border",
              selectedId === t.id
                ? "bg-brand text-white border-brand"
                : "bg-bg-surface/60 border-line text-ink-muted hover:text-ink hover:border-line-strong"
            )}
          >
            {t.titulo}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        {/* Trilha header */}
        <div className="flex items-center justify-between p-4 border-b border-line">
          <div className="flex items-center gap-3">
            <button className="p-1 rounded text-ink-muted hover:text-ink hover:bg-bg-raised">
              <ChevronUp size={16} />
            </button>
            <h2 className="text-base font-semibold">{trilha.titulo}</h2>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Save size={12} />
              SALVAR
            </Button>
            <Button variant="ghost" size="icon">
              <Trash2 size={14} className="text-bad-soft" />
            </Button>
          </div>
        </div>

        {/* Split editor */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-line">
          {/* Left: Detalhes da Vitrine */}
          <div className="p-5">
            <SectionTitle dot="#F54900" label="DETALHES DA VITRINE" />

            <div className="space-y-5 mt-4">
              <div>
                <Label>NOME DA TRILHA</Label>
                <Input defaultValue={trilha.titulo} />
              </div>

              <div>
                <Label>DESCRIÇÃO PÚBLICA PARA ALUNOS</Label>
                <Textarea
                  defaultValue={trilha.descricaoLonga}
                  rows={4}
                />
              </div>

              <div>
                <Label>PRÉ-REQUISITOS (TAGS)</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {preReqs.map((p, i) => (
                    <Badge key={i} tone="neutral" size="md" className="gap-1.5">
                      {p}
                      <button
                        onClick={() => setPreReqs(preReqs.filter((_, idx) => idx !== i))}
                        className="hover:text-ink"
                      >
                        <X size={10} />
                      </button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Adicionar pré-requisito..." />
                  <Button variant="accent" size="icon">
                    <Plus size={14} />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Estrutura Curricular */}
          <div className="p-5 bg-bg-base/30">
            <div className="flex items-center justify-between mb-4">
              <SectionTitle dot="#F54900" label="ESTRUTURA CURRICULAR (ROADMAP)" />
              <span className="text-[10px] text-accent tracking-wider font-semibold">
                NÍVEL · HORAS
              </span>
            </div>

            <div className="space-y-2">
              {trilha.modulos.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3 p-3 rounded border border-line bg-bg-surface/60 hover:border-line-strong transition-colors group"
                >
                  <div className="w-8 h-8 rounded bg-bg-raised flex items-center justify-center font-mono text-sm text-ink-muted shrink-0">
                    {m.numero}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-wide truncate">
                      {m.titulo}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge tone={nivelColor[m.nivel] || "brand"} size="sm">
                        {m.nivel}
                      </Badge>
                      <span className="text-xs text-ink-muted">{m.horas}h</span>
                    </div>
                  </div>
                </div>
              ))}

              <button className="w-full flex items-center justify-center gap-2 p-3 rounded border border-dashed border-line hover:border-accent hover:text-accent text-ink-muted transition-colors text-xs font-medium uppercase tracking-wider">
                <Plus size={14} />
                Adicionar novo módulo
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Label({ children }) {
  return (
    <p className="text-[10px] uppercase tracking-wider text-ink-muted font-medium mb-1.5">
      {children}
    </p>
  );
}

function SectionTitle({ dot, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 rounded-full" style={{ background: dot }} />
      <span className="text-[10px] uppercase tracking-wider text-accent font-semibold">
        {label}
      </span>
    </div>
  );
}
