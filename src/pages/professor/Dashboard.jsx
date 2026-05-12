import { Link } from "react-router-dom";
import {
  BookOpen,
  Users,
  Calendar,
  TrendingUp,
  Clock,
  CalendarCheck,
  GraduationCap,
  ArrowRight,
  Pencil,
} from "lucide-react";
import { KpiCard } from "@/components/shared/KpiCard";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { turmasProfessor, usuarioAtual } from "@/lib/mockData";
import { TurmaCard } from "@/components/shared/TurmaCard";

const ativas = turmasProfessor.filter((t) => t.status === "ativa");

export default function ProfessorDashboard() {
  const prof = usuarioAtual.professor;
  return (
    <div>
      <PageHeader
        title={`Olá, ${prof.titulo} ${prof.nome}!`}
        subtitle="Gerencie suas turmas e acompanhe o progresso dos alunos"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <KpiCard variant="blue" icon={BookOpen} label="Turmas Ativas" value="3" />
        <KpiCard variant="ghost" icon={Users} label="Total de Alunos" value="84" />
        <KpiCard variant="ghost" icon={Calendar} label="Aulas Esta Semana" value="12" />
        <KpiCard variant="ghost" icon={TrendingUp} label="Taxa de Aprovação" value="89%" />
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Turmas Ativas</h2>
        <Link
          to="/professor/turmas"
          className="text-xs text-ink-muted hover:text-ink inline-flex items-center gap-1"
        >
          Ver todas <ArrowRight size={12} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {ativas.map((t) => (
          <TurmaCard key={t.id} turma={t} action="gerenciar" />
        ))}
      </div>

      <Card className="p-5">
        <h3 className="text-base font-semibold mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <QuickAction
            icon={CalendarCheck}
            color="#3B82F6"
            title="Registrar Presença"
            desc="Marcar presença dos alunos"
          />
          <QuickAction
            icon={Pencil}
            color="#10B981"
            title="Lançar Notas"
            desc="Adicionar notas e avaliações"
            to={`/professor/turmas/${ativas[0].id}/notas`}
          />
          <QuickAction
            icon={BookOpen}
            color="#8B5CF6"
            title="Ver Todas Turmas"
            desc="Acessar histórico completo"
            to="/professor/turmas"
          />
        </div>
      </Card>
    </div>
  );
}

function QuickAction({ icon: Icon, color, title, desc, to }) {
  const inner = (
    <div className="p-4 rounded-lg border border-line bg-bg-base/40 hover:border-line-strong hover:bg-bg-raised/40 transition-colors group">
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded flex items-center justify-center shrink-0"
          style={{ background: `${color}22`, color }}
        >
          <Icon size={16} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold leading-tight">{title}</p>
          <p className="text-xs text-ink-muted leading-tight mt-0.5">{desc}</p>
        </div>
        <ArrowRight
          size={14}
          className="text-ink-faint group-hover:text-ink-muted group-hover:translate-x-0.5 transition-all"
        />
      </div>
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : <button className="text-left w-full">{inner}</button>;
}
