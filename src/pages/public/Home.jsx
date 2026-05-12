import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileText,
  BookOpen,
  Award,
  Boxes,
  Github,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { KlassLogo } from "@/components/KlassLogo";
import { trilhas } from "@/lib/mockData";

const features = [
  {
    icon: Boxes,
    title: "Automação de Matrículas",
    desc: "Elimine planilhas e retrabalho. Fluxos inteligentes que validam pré-requisitos automaticamente via banco de dados.",
  },
  {
    icon: BookOpen,
    title: "Diário de Classe Digital",
    desc: "Gestão centralizada de notas e presenças para docentes, com suporte ao lançamento manual ou via integração.",
  },
  {
    icon: Award,
    title: "Certificação Integrada",
    desc: "Emissão autônoma de diplomas em PDF nativamente pelo sistema assim que o aluno atinge 100% de progresso.",
  },
  {
    icon: FileText,
    title: "Arquitetura Modular",
    desc: "Construído em Domain-Driven Design com Supabase e React. Agnóstico e independente de ferramentas externas.",
  },
];

const categorias = ["Todos", "Graduação", "Pós-Graduação", "Cursos Livres"];

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] hero-glow pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Badge tone="neutral" className="mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-soft animate-pulse" />
            Projeto Open Source
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.05]">
            O ERP Educacional
            <br />
            <span className="text-gradient-brand">Definitivo.</span>
          </h1>
          <p className="text-base md:text-lg text-ink-muted mt-6 max-w-xl mx-auto text-balance">
            Automatize matrículas, orquestre diários de classe e emita certificados
            digitais em uma única plataforma modular, autossuficiente e documentada
            para a máxima usabilidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <Link to="/login">
              <Button variant="primary" size="lg" className="rounded-full px-6">
                Acessar Plataforma
                <ArrowRight size={16} />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="rounded-full px-6">
              <FileText size={14} />
              Ler Documentação
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="modulos" className="relative py-20 border-t border-line/50">
        <div className="max-w-[1100px] mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Projetado para Escalar
            </h2>
            <p className="text-ink-muted mt-3 max-w-2xl mx-auto text-balance">
              O Klass substitui sistemas legados e centraliza o ciclo de vida do aluno com
              uma arquitetura orientada a eventos bem definida e transparente.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="klass-card p-5 hover:border-line-strong transition-colors group"
              >
                <div className="w-9 h-9 rounded bg-brand-bg border border-brand-border flex items-center justify-center mb-4 group-hover:bg-brand/20 transition-colors">
                  <Icon size={16} className="text-brand-soft" />
                </div>
                <h3 className="text-base font-semibold mb-2">{title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vitrine */}
      <section id="arquitetura" className="relative py-20">
        <div className="max-w-[1100px] mx-auto px-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Vitrine Acadêmica
              </h2>
              <p className="text-ink-muted mt-2 text-sm">
                Explore as matrizes curriculares demonstrativas do sistema.
              </p>
            </div>
            <div className="flex gap-1 p-1 rounded-full border border-line bg-bg-surface/60">
              {categorias.map((c, i) => (
                <button
                  key={c}
                  className={
                    i === 0
                      ? "px-3 py-1.5 text-xs font-medium rounded-full bg-bg-raised text-ink"
                      : "px-3 py-1.5 text-xs font-medium rounded-full text-ink-muted hover:text-ink transition-colors"
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trilhas.slice(0, 3).map((t) => (
              <Link
                key={t.id}
                to={`/aluno/catalogo/${t.id}`}
                className="klass-card p-5 hover:border-line-strong transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <Badge tone="brand" size="sm" className="rounded">
                    {t.nivel}
                  </Badge>
                  <span className="text-xs text-ink-dim">{t.horas}h</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 leading-tight">
                  {t.titulo}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed line-clamp-3">
                  {t.descricao}
                </p>
                <div className="mt-4 pt-4 border-t border-line text-xs text-brand-soft inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Ver matriz curricular
                  <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-bg-surface/40 mt-12">
        <div className="max-w-[1100px] mx-auto px-5 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <KlassLogo />
            <p className="text-xs text-ink-dim mt-4 leading-relaxed">
              Universidade Presbiteriana Mackenzie
              <br />
              Projeto de TCC · Sistemas de Informação
              <br />
              São Paulo, SP · Brasil
            </p>
          </div>
          <FooterCol
            title="Módulos"
            links={[
              "Identidade e Acesso",
              "Catálogo Curricular",
              "Motor de Seleção",
              "Diário de Classe",
              "Certificação Nativa",
            ]}
          />
          <FooterCol
            title="Recursos"
            links={[
              "Documentação do Projeto",
              "Esquema de Banco de Dados",
              "Repositório GitHub",
            ]}
          />
          <FooterCol
            title="Sobre"
            links={["Apresentação da Banca", "Metodologia", "Contato Acadêmico"]}
          />
        </div>
        <div className="border-t border-line py-5 text-center text-xs text-ink-dim">
          © 2026 Klass ERP. Desenvolvido para fins acadêmicos.
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-3">{title}</h4>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-xs text-ink-muted hover:text-ink transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
