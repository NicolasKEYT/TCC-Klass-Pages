import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, Clock, BookOpen, Award, CheckCircle2, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trilhas } from "@/lib/mockData";

const nivelTone = {
  INICIANTE: "ok",
  INTERMEDIÁRIO: "warn",
  AVANÇADO: "bad",
  ESPECIALIZAÇÃO: "accent",
};

const nivelLabel = {
  Ini: "Iniciante",
  Int: "Intermediário",
  Avç: "Avançado",
};

export default function AlunoDetalheTrilha() {
  const { id } = useParams();
  const trilha = trilhas.find((t) => t.id === id);
  if (!trilha) return <Navigate to="/aluno/catalogo" replace />;

  return (
    <div>
      <Link
        to="/aluno/catalogo"
        className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink mb-4"
      >
        <ArrowLeft size={12} />
        Voltar ao catálogo
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div>
          {/* Hero */}
          <div className="klass-card p-6 mb-6 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-brand/10 blur-3xl pointer-events-none" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge tone={nivelTone[trilha.nivel] || "brand"}>{trilha.nivel}</Badge>
                <Badge tone="neutral">{trilha.categoria}</Badge>
                <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                  <Clock size={12} /> {trilha.horas}h totais
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-3">
                {trilha.titulo}
              </h1>
              <p className="text-ink-muted leading-relaxed max-w-2xl">
                {trilha.descricaoLonga}
              </p>
            </div>
          </div>

          {/* Pré-requisitos */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted mb-3">
              Pré-requisitos
            </h2>
            <div className="flex flex-wrap gap-2">
              {trilha.preRequisitos.map((p) => (
                <Badge key={p} tone="brand" size="md">
                  <CheckCircle2 size={11} />
                  {p}
                </Badge>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                Estrutura Curricular
              </h2>
              <span className="text-[10px] uppercase tracking-wider text-ink-dim">
                {trilha.modulos.length} módulos · {trilha.horas}h
              </span>
            </div>
            <div className="space-y-2">
              {trilha.modulos.map((m, idx) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3 p-4 rounded-lg border border-line bg-bg-surface/60 hover:border-line-strong transition-colors relative"
                >
                  {/* Connector line */}
                  {idx < trilha.modulos.length - 1 && (
                    <span className="absolute left-[27px] top-full h-2 w-px bg-line z-0" />
                  )}
                  <div className="w-10 h-10 rounded-full border-2 border-brand bg-bg-base flex items-center justify-center font-mono text-sm shrink-0 z-10">
                    {m.numero}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-wide">
                      {m.titulo}
                    </p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-ink-muted">
                      <span>{nivelLabel[m.nivel] || m.nivel}</span>
                      <span>·</span>
                      <span>{m.horas}h</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar CTA */}
        <aside className="lg:sticky lg:top-24 self-start space-y-4">
          <Card className="p-5">
            <h3 className="text-base font-semibold mb-1">Inscrever-se na trilha</h3>
            <p className="text-xs text-ink-muted mb-4">
              Acesso à matrícula com aprovação automática se atender aos pré-requisitos.
            </p>
            <Button variant="primary" size="lg" className="w-full mb-3">
              Inscrever-se
              <ArrowRight size={16} />
            </Button>
            <Button variant="outline" size="md" className="w-full">
              Adicionar à lista de interesse
            </Button>
          </Card>

          <Card className="p-5 space-y-3">
            <h4 className="text-xs uppercase tracking-wider text-ink-dim font-semibold">
              O que será desbloqueado
            </h4>
            <Feature icon={BookOpen} label={`${trilha.modulos.length} módulos sequenciais`} />
            <Feature icon={Clock} label={`${trilha.horas} horas de conteúdo`} />
            <Feature icon={Award} label="Certificado nativo ao concluir" />
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-3 text-sm text-ink-muted">
      <div className="w-7 h-7 rounded bg-brand-bg border border-brand-border flex items-center justify-center text-brand-soft shrink-0">
        <Icon size={12} />
      </div>
      {label}
    </div>
  );
}
