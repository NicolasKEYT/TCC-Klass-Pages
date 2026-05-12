import { Link } from "react-router-dom";
import { ArrowLeft, Award } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { minhasInscricoes, certificadoExemplo } from "@/lib/mockData";

export default function AlunoInscricoes() {
  return (
    <div>
      <Link
        to="/aluno/inicio"
        className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink mb-2"
      >
        <ArrowLeft size={12} />
        Voltar ao perfil
      </Link>
      <PageHeader
        title="Minhas Inscrições"
        subtitle="Histórico completo de matrículas e cursos concluídos"
      />

      <Section
        title="Finalizadas"
        count={minhasInscricoes.finalizadas.length}
        tone="ok"
        items={minhasInscricoes.finalizadas}
        showCertificate
      />

      <div className="h-8" />

      <Section
        title="Outras"
        count={minhasInscricoes.outras.length}
        tone="neutral"
        items={minhasInscricoes.outras}
      />
    </div>
  );
}

function Section({ title, count, tone, items, showCertificate }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <Badge tone={tone} size="md">
          {count}
        </Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((i) => (
          <InscricaoCard key={i.id} item={i} showCertificate={showCertificate} />
        ))}
      </div>
    </div>
  );
}

function InscricaoCard({ item, showCertificate }) {
  const elegivel =
    showCertificate &&
    item.status === "aprovado" &&
    item.aproveitamento === 100 &&
    item.frequencia === 100;
  return (
    <Card className="p-5 hover:border-line-strong transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0 flex-1">
          <p className="turma-id text-xs text-ink-muted mb-1.5">{item.turma}</p>
          <h3 className="text-sm font-semibold leading-snug line-clamp-2 min-h-[40px]">
            {item.titulo}
          </h3>
        </div>
        <StatusBadge status={item.status} />
      </div>
      <div className="space-y-3">
        <Stat label="Aproveitamento" value={item.aproveitamento} />
        <Stat label="Frequência" value={item.frequencia} />
      </div>
      {elegivel && (
        <div className="mt-4 pt-4 border-t border-line">
          <Link to={`/aluno/certificado/${certificadoExemplo.id}`}>
            <Button variant="soft" size="sm" className="w-full">
              <Award size={12} />
              Baixar certificado
            </Button>
          </Link>
        </div>
      )}
    </Card>
  );
}

function Stat({ label, value }) {
  const tone = value >= 90 ? "ok" : value >= 60 ? "warn" : value > 0 ? "bad" : "bad";
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] mb-1">
        <span className="text-ink-muted">{label}</span>
        <span className="text-ink font-mono">{value}%</span>
      </div>
      <Progress value={value} tone={tone} />
    </div>
  );
}
