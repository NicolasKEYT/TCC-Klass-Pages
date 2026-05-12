import { Link, useParams, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Share2,
  ShieldCheck,
  Sparkles,
  Linkedin,
} from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { certificadoExemplo, minhasInscricoes } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";

export default function AlunoCertificado() {
  const { id } = useParams();
  // só temos um certificado-exemplo no mock; em produção viria do banco
  if (id && id !== certificadoExemplo.id) {
    return <Navigate to={`/aluno/certificado/${certificadoExemplo.id}`} replace />;
  }
  const cert = certificadoExemplo;
  return (
    <div>
      <Link
        to="/aluno/inscricoes"
        className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink mb-2"
      >
        <ArrowLeft size={12} />
        Voltar para Minhas Inscrições
      </Link>

      <PageHeader
        title="Certificado Digital"
        subtitle="Documento gerado nativamente pelo Klass, sem dependência de serviços externos"
        actions={
          <>
            <Button variant="outline">
              <Linkedin size={14} />
              Compartilhar
            </Button>
            <Button variant="outline">
              <ShieldCheck size={14} />
              Verificar autenticidade
            </Button>
            <Button variant="primary">
              <Download size={14} />
              Baixar PDF
            </Button>
          </>
        }
      />

      {/* Certificate Preview */}
      <div className="rounded-xl border border-line bg-bg-surface/40 p-4 md:p-8 mb-6 overflow-x-auto">
        <CertificadoCard cert={cert} />
      </div>

      {/* MS5 explainer */}
      <Card className="p-5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded bg-brand-bg border border-brand-border flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-brand-soft" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold mb-1.5">
              Certificação Nativa · Microsserviço MS5
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              Este certificado é renderizado em PDF client-side via{" "}
              <code className="font-mono text-brand-soft">@react-pdf/renderer</code> a partir
              dos dados validados no Supabase. O código de verificação único
              (<code className="font-mono">{cert.codigoVerificacao}</code>) é assinado pelo
              banco no momento da emissão e pode ser consultado pela URL pública,
              eliminando a dependência de plataformas terceirizadas como o Diploma Safe.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge tone="brand" size="sm">Client-side rendering</Badge>
              <Badge tone="brand" size="sm">RLS protegido</Badge>
              <Badge tone="brand" size="sm">Verificável publicamente</Badge>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function CertificadoCard({ cert }) {
  return (
    <div
      className="mx-auto aspect-[1.414/1] w-full max-w-[900px] relative shadow-2xl"
      style={{
        background:
          "linear-gradient(135deg, #FAF7F0 0%, #F5F0E6 100%)",
        color: "#1a1a1a",
      }}
    >
      {/* Decorative borders */}
      <div className="absolute inset-3 border-2 border-[#C8A75B]/40" />
      <div className="absolute inset-4 border border-[#C8A75B]/30" />

      {/* Corner ornaments */}
      <CornerOrnament className="top-4 left-4" />
      <CornerOrnament className="top-4 right-4 -scale-x-100" />
      <CornerOrnament className="bottom-4 left-4 -scale-y-100" />
      <CornerOrnament className="bottom-4 right-4 -scale-100" />

      <div className="relative w-full h-full p-6 md:p-12 flex flex-col">
        {/* Top: brasão + instituição */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#7a5c1e] font-semibold">
              {cert.instituicao}
            </p>
            <p className="text-[9px] md:text-[11px] uppercase tracking-[0.25em] text-[#7a5c1e]/70 mt-1">
              Sistema Klass · Certificação Nativa
            </p>
          </div>
          <Brasao />
        </div>

        {/* Body */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-2 md:px-6 -mt-2">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#7a5c1e] mb-3 md:mb-4">
            Certificado de Conclusão
          </p>
          <p className="text-xs md:text-sm text-[#3a3a3a] mb-2">Certificamos que</p>
          <h1
            className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-3 md:mb-4 leading-tight"
            style={{ fontFamily: "Geist, serif" }}
          >
            {cert.aluno}
          </h1>
          <p className="text-xs md:text-sm text-[#3a3a3a] max-w-2xl leading-relaxed">
            concluiu com aproveitamento o módulo{" "}
            <span className="font-semibold text-[#1a1a1a]">{cert.modulo}</span>, integrante
            da trilha <span className="font-semibold">{cert.trilha}</span>, perfazendo a
            carga horária total de{" "}
            <span className="font-semibold">{cert.cargaHoraria} horas</span> em{" "}
            {formatDate(cert.dataConclusao)}.
          </p>
        </div>

        {/* Bottom: assinaturas + QR */}
        <div className="grid grid-cols-3 gap-2 md:gap-6 items-end">
          <div className="text-center">
            <div className="h-px bg-[#7a5c1e]/50 mb-2" />
            <p className="text-[10px] md:text-xs font-semibold text-[#1a1a1a]">
              {cert.professor}
            </p>
            <p className="text-[8px] md:text-[10px] text-[#3a3a3a] uppercase tracking-wider">
              Professor(a) responsável
            </p>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <QrCode />
            <p className="text-[8px] md:text-[9px] uppercase tracking-wider text-[#7a5c1e] font-semibold">
              {cert.codigoVerificacao}
            </p>
          </div>

          <div className="text-center">
            <div className="h-px bg-[#7a5c1e]/50 mb-2" />
            <p className="text-[10px] md:text-xs font-semibold text-[#1a1a1a]">
              Coordenação Acadêmica
            </p>
            <p className="text-[8px] md:text-[10px] text-[#3a3a3a] uppercase tracking-wider">
              Klass · Turma {cert.turma}
            </p>
          </div>
        </div>

        {/* Tiny issue date */}
        <p className="absolute bottom-2 right-6 text-[8px] md:text-[9px] text-[#7a5c1e]/70 uppercase tracking-wider">
          Emitido em {formatDate(cert.dataEmissao)}
        </p>
      </div>
    </div>
  );
}

function Brasao() {
  return (
    <svg viewBox="0 0 60 60" className="w-12 h-12 md:w-16 md:h-16 shrink-0">
      <defs>
        <linearGradient id="brasao-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8A75B" />
          <stop offset="100%" stopColor="#7a5c1e" />
        </linearGradient>
      </defs>
      <circle cx="30" cy="30" r="28" fill="url(#brasao-grad)" />
      <circle cx="30" cy="30" r="24" fill="none" stroke="#FAF7F0" strokeWidth="0.5" />
      <text
        x="30"
        y="36"
        textAnchor="middle"
        fill="#FAF7F0"
        fontFamily="serif"
        fontWeight="bold"
        fontSize="18"
      >
        K
      </text>
      <circle cx="30" cy="14" r="1.2" fill="#FAF7F0" />
      <circle cx="46" cy="30" r="1.2" fill="#FAF7F0" />
      <circle cx="30" cy="46" r="1.2" fill="#FAF7F0" />
      <circle cx="14" cy="30" r="1.2" fill="#FAF7F0" />
    </svg>
  );
}

function CornerOrnament({ className }) {
  return (
    <svg viewBox="0 0 40 40" className={`absolute w-10 h-10 md:w-12 md:h-12 ${className}`}>
      <path
        d="M2 2 L2 14 M2 2 L14 2 M2 8 L8 8 L8 2"
        stroke="#C8A75B"
        strokeWidth="1.5"
        fill="none"
      />
      <circle cx="2" cy="2" r="2" fill="#C8A75B" />
    </svg>
  );
}

// Pseudo-QR (visual apenas — 13x13 padrão fixo + 3 finder patterns)
function QrCode() {
  const pattern = [
    "#######.#.#.#######",
    "#.....#.##..#.....#",
    "#.###.#..#.##.###.#",
    "#.###.#.##.##.###.#",
    "#.###.#.#.#.#.###.#",
    "#.....#..##.#.....#",
    "#######.#.#.#######",
    "........#.#........",
    "##.#.#.##.#.#.##.#.",
    "..#####.#..####...#",
    "#.#.##.#.##.#.#.##.",
    "..#..####.##..####.",
    "#.##.#.#.##.##.#.#.",
    "########..##.##.##.",
    "........###.####.#.",
    "#######.#.##.#.##.#",
    "#.....#.####.#.#.##",
    "#.###.#.##.######.#",
    "#######.#.##.#.#.##",
  ];
  const size = pattern.length;
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-12 h-12 md:w-16 md:h-16"
      shapeRendering="crispEdges"
    >
      <rect width={size} height={size} fill="#FAF7F0" />
      {pattern.map((row, y) =>
        row.split("").map((c, x) =>
          c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1a1a1a" /> : null
        )
      )}
    </svg>
  );
}
