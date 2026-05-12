import { Link } from "react-router-dom";
import {
  FileText,
  Clock,
  CheckCircle2,
  TrendingUp,
  Search,
  ArrowRight,
} from "lucide-react";
import { KpiCard } from "@/components/shared/KpiCard";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Progress } from "@/components/ui/progress";
import { usuarioAtual, minhasInscricoes } from "@/lib/mockData";

const recentes = minhasInscricoes.finalizadas.slice(0, 3);

export default function AlunoInicio() {
  const aluno = usuarioAtual.aluno;
  return (
    <div>
      <PageHeader
        title={`Olá, ${aluno.nome}!`}
        subtitle="Bem-vindo de volta ao Portal do Aluno"
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <KpiCard variant="blue" icon={FileText} label="Total de Inscrições" value="12" />
        <KpiCard variant="ghost" icon={Clock} label="Em Andamento" value="0" />
        <KpiCard variant="ghost" icon={CheckCircle2} label="Finalizadas" value="7" />
        <KpiCard variant="green" icon={TrendingUp} label="Taxa de Aprovação" value="86%" />
      </div>

      {/* Turmas Disponíveis */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Turmas Disponíveis</h2>
        <Link
          to="/aluno/catalogo"
          className="text-xs text-ink-muted hover:text-ink inline-flex items-center gap-1"
        >
          Ver catálogo <ArrowRight size={12} />
        </Link>
      </div>
      <Card className="mb-8">
        <EmptyState
          icon={Search}
          title="Nenhuma turma disponível no momento."
          description="Quando novas turmas forem abertas, você verá aqui."
          action={
            <Link to="/aluno/catalogo">
              <Button variant="primary" size="sm">
                <Search size={12} />
                Explorar catálogo
              </Button>
            </Link>
          }
        />
      </Card>

      {/* Inscrições Recentes */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Minhas Inscrições Recentes</h2>
        <Link
          to="/aluno/inscricoes"
          className="text-xs text-ink-muted hover:text-ink inline-flex items-center gap-1"
        >
          Ver todas <ArrowRight size={12} />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recentes.map((i) => (
          <Card key={i.id} className="p-5 hover:border-line-strong transition-colors">
            <div className="flex items-start justify-between gap-2 mb-3">
              <p className="turma-id text-xs text-ink-muted">{i.turma}</p>
              <StatusBadge status={i.status} size="sm" />
            </div>
            <h3 className="text-sm font-semibold leading-snug mb-4 line-clamp-2 min-h-[40px]">
              {i.titulo}
            </h3>
            <div className="space-y-2.5">
              <Stat label="Aproveitamento" value={i.aproveitamento} />
              <Stat label="Frequência" value={i.frequencia} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  const tone = value >= 90 ? "ok" : value >= 60 ? "warn" : "bad";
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
