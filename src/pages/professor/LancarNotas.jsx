import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Save, Sparkles, AlertTriangle, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { alunosDaTurma, turmasProfessor } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export default function ProfessorLancarNotas() {
  const { turmaId } = useParams();
  const turma = turmasProfessor.find((t) => t.id === turmaId) || turmasProfessor[0];
  const [notas, setNotas] = useState(
    Object.fromEntries(alunosDaTurma.map((a) => [a.id, a.nota ?? ""]))
  );

  const updateNota = (id, val) => setNotas((s) => ({ ...s, [id]: val }));

  return (
    <div>
      <Link
        to="/professor/turmas"
        className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink mb-2"
      >
        <ArrowLeft size={12} />
        Voltar para Minhas Turmas
      </Link>

      <PageHeader
        title="Lançar Notas"
        subtitle={`${turma.codigo} · ${turma.titulo}`}
        actions={
          <>
            <Button variant="outline">
              <Sparkles size={14} />
              Sincronizar via n8n
            </Button>
            <Button variant="primary">
              <Save size={14} />
              Salvar tudo
            </Button>
          </>
        }
      />

      {/* Info bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <InfoTile label="Alunos" value={alunosDaTurma.length} />
        <InfoTile
          label="Avaliação"
          value="Prova 1"
          sub="Peso 30%"
        />
        <InfoTile label="Prazo" value="15/Abr" sub="2 dias restantes" />
        <InfoTile
          label="Média da turma"
          value="7.6"
          tone="ok"
        />
      </div>

      <Card className="overflow-hidden">
        <div className="px-5 py-3 border-b border-line flex items-center justify-between">
          <h3 className="text-sm font-semibold">Lista de alunos</h3>
          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <LegendDot color="#10B981" label="OK" />
            <LegendDot color="#F0B100" label="Atenção" />
            <LegendDot color="#FB2C36" label="Risco" />
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:block">
          <div className="grid grid-cols-[40px_2fr_1fr_1fr_1fr_80px] gap-3 px-5 py-3 text-[10px] uppercase tracking-wider text-ink-dim border-b border-line bg-bg-base/40">
            <div></div>
            <div>Aluno</div>
            <div>Matrícula</div>
            <div>Frequência</div>
            <div>Nota</div>
            <div className="text-right">Status</div>
          </div>
          {alunosDaTurma.map((a, idx) => (
            <div
              key={a.id}
              className="grid grid-cols-[40px_2fr_1fr_1fr_1fr_80px] gap-3 px-5 py-3 items-center border-b border-line last:border-b-0 hover:bg-bg-raised/30 transition-colors"
            >
              <div className="text-xs text-ink-dim font-mono">{String(idx + 1).padStart(2, "0")}</div>
              <div className="text-sm font-medium truncate">{a.nome}</div>
              <div className="text-xs text-ink-muted font-mono">{a.matricula}</div>
              <FrequenciaCell value={a.frequencia} />
              <div>
                <Input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={notas[a.id]}
                  onChange={(e) => updateNota(a.id, e.target.value)}
                  placeholder="—"
                  className="h-9 w-24 text-sm font-mono text-center"
                />
              </div>
              <div className="text-right">
                <StatusPill status={a.status} />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-line">
          {alunosDaTurma.map((a) => (
            <div key={a.id} className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{a.nome}</p>
                  <p className="text-xs text-ink-muted font-mono">{a.matricula}</p>
                </div>
                <StatusPill status={a.status} />
              </div>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-ink-dim mb-1">Frequência</p>
                  <FrequenciaCell value={a.frequencia} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-ink-dim mb-1">Nota</p>
                  <Input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    value={notas[a.id]}
                    onChange={(e) => updateNota(a.id, e.target.value)}
                    placeholder="—"
                    className="h-9 text-sm font-mono"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="mt-6 p-4 rounded border border-line bg-bg-surface/40">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded bg-brand-bg flex items-center justify-center shrink-0">
            <Sparkles size={14} className="text-brand-soft" />
          </div>
          <div className="text-xs text-ink-muted leading-relaxed">
            <strong className="text-ink">Diário híbrido:</strong> você pode lançar notas manualmente
            ou sincronizar automaticamente via integração com Moodle através do middleware n8n
            (quando ativado). As notas síncronas são marcadas com badge dedicado.
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoTile({ label, value, sub, tone = "neutral" }) {
  return (
    <div className="klass-card p-4">
      <p className="text-[10px] uppercase tracking-wider text-ink-dim mb-1">{label}</p>
      <p
        className={cn(
          "text-2xl font-bold tracking-tight",
          tone === "ok" && "text-ok-soft"
        )}
      >
        {value}
      </p>
      {sub && <p className="text-xs text-ink-muted mt-0.5">{sub}</p>}
    </div>
  );
}

function FrequenciaCell({ value }) {
  const tone = value >= 75 ? "ok" : value >= 60 ? "warn" : "bad";
  const cls = tone === "ok" ? "bg-ok-soft" : tone === "warn" ? "bg-warn" : "bg-bad";
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-mono">{value}%</span>
      <div className="flex-1 progress-track">
        <div className={cn("progress-fill", cls)} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  if (status === "ok") return <Badge tone="ok" size="sm"><CheckCircle2 size={10}/> OK</Badge>;
  if (status === "warn") return <Badge tone="warn" size="sm"><AlertTriangle size={10}/> Atenção</Badge>;
  if (status === "bad") return <Badge tone="bad" size="sm"><AlertTriangle size={10}/> Risco</Badge>;
  return <Badge tone="neutral" size="sm">Pendente</Badge>;
}

function LegendDot({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="inline-block w-2 h-2 rounded-full" style={{ background: color }} />
      <span>{label}</span>
    </div>
  );
}
