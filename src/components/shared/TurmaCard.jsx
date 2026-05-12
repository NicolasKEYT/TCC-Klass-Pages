import { Link } from "react-router-dom";
import { Users, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const colorMap = {
  orange: "#F54900",
  blue: "#3B82F6",
  green: "#10B981",
  pink: "#D4537E",
  amber: "#F59E0B",
  purple: "#8B5CF6",
};

const statusBadge = {
  ativa: { label: "Ativa", tone: "ok" },
  concluida: { label: "Concluída", tone: "neutral" },
  futura: { label: "Futura", tone: "warn" },
};

export function TurmaCard({ turma, action = "gerenciar" }) {
  const bg = colorMap[turma.cor] || "#3B82F6";
  const status = statusBadge[turma.status] || statusBadge.ativa;
  const actionLabel = action === "gerenciar" ? "Gerenciar Turma" : "Ver Detalhes";
  const actionHref = `/professor/turmas/${turma.id}/notas`;
  return (
    <div className="rounded-lg overflow-hidden border border-line bg-bg-surface/60 hover:border-line-strong transition-colors flex flex-col">
      {/* Header colorido */}
      <div
        className="p-4 relative"
        style={{ background: bg }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="turma-id text-xl text-white tracking-wide">{turma.codigo}</p>
            <p className="text-xs text-white/85 mt-1 leading-snug line-clamp-2">
              {turma.titulo}
            </p>
          </div>
          <Badge tone={status.tone} size="sm" className="shrink-0 bg-black/25 border-white/15 text-white">
            {status.label}
          </Badge>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col">
        <ul className="space-y-2 text-sm text-ink-muted flex-1">
          <li className="inline-flex items-center gap-2">
            <Users size={13} className="text-ink-faint" />
            {turma.alunos} alunos
          </li>
          {turma.horario && (
            <li className="inline-flex items-center gap-2">
              <Clock size={13} className="text-ink-faint" />
              {turma.horario}
            </li>
          )}
          {turma.proxima && (
            <li className="inline-flex items-center gap-2">
              <Calendar size={13} className="text-ink-faint" />
              Próxima: {turma.proxima}
            </li>
          )}
          {!turma.proxima && turma.periodo && (
            <li className="inline-flex items-center gap-2">
              <Calendar size={13} className="text-ink-faint" />
              {turma.periodo}
            </li>
          )}
        </ul>
        <Link to={actionHref} className="mt-4">
          <Button variant="outline" size="sm" className="w-full">
            {actionLabel}
          </Button>
        </Link>
      </div>
    </div>
  );
}
