import {
  FileText,
  Users,
  BookOpen,
  MapPin,
  TrendingUp,
  Award,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { KpiCard } from "@/components/shared/KpiCard";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardHeader, CardTitle, CardSubtitle, CardContent } from "@/components/ui/card";
import {
  tendenciaMatriculas,
  distribuicaoCategoria,
  atividadesRecentes,
} from "@/lib/mockData";

const tipoIcon = {
  matricula: { icon: FileText, color: "#155DFC" },
  certificado: { icon: Award, color: "#10B981" },
  nota: { icon: RefreshCw, color: "#F59E0B" },
  trilha: { icon: Sparkles, color: "#8B5CF6" },
};

export default function AdminDashboard() {
  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Visão geral do sistema educacional" />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        <KpiCard
          variant="blue"
          icon={FileText}
          label="Inscrições Pendentes"
          value="1.234"
          delta={12}
          deltaLabel="+120 esta semana"
          trend="up"
        />
        <KpiCard
          variant="orange"
          icon={Users}
          label="Matrículas Pendentes"
          value="12.345"
          delta={5}
          deltaLabel="+890 este mês"
          trend="down"
        />
        <KpiCard
          variant="green"
          icon={BookOpen}
          label="Turmas Ativas"
          value="123"
          delta={8}
          deltaLabel="+8 novas turmas"
          trend="up"
        />
        <KpiCard
          variant="purple"
          icon={MapPin}
          label="Trilhas"
          value="12"
          delta={3}
          deltaLabel="2 em desenvolvimento"
          trend="up"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Tendência de Matrículas</CardTitle>
            <CardSubtitle>Últimos 5 meses</CardSubtitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tendenciaMatriculas}>
                  <defs>
                    <linearGradient id="gradInscricoes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#155DFC" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#155DFC" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradMatriculas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                  <XAxis
                    dataKey="mes"
                    stroke="#71717B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#71717B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#18181B",
                      border: "1px solid #27272A",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                    labelStyle={{ color: "#FAFAFA" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="inscricoes"
                    stroke="#155DFC"
                    strokeWidth={2}
                    fill="url(#gradInscricoes)"
                    name="Inscrições"
                  />
                  <Area
                    type="monotone"
                    dataKey="matriculas"
                    stroke="#10B981"
                    strokeWidth={2}
                    fill="url(#gradMatriculas)"
                    name="Matrículas"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-4 justify-center mt-2">
              <LegendDot color="#155DFC" label="Inscrições" />
              <LegendDot color="#10B981" label="Matrículas" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Categoria</CardTitle>
            <CardSubtitle>Turmas e alunos por área</CardSubtitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distribuicaoCategoria}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                  <XAxis
                    dataKey="area"
                    stroke="#71717B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#71717B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#18181B",
                      border: "1px solid #27272A",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                    labelStyle={{ color: "#FAFAFA" }}
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  />
                  <Bar dataKey="turmas" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Turmas" />
                  <Bar dataKey="alunos" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Alunos" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-4 justify-center mt-2">
              <LegendDot color="#F59E0B" label="Turmas" />
              <LegendDot color="#8B5CF6" label="Alunos" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader>
          <CardTitle>Atividades Recentes</CardTitle>
          <CardSubtitle>Últimas atualizações do sistema</CardSubtitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {atividadesRecentes.map((a) => {
              const { icon: Icon, color } = tipoIcon[a.tipo];
              return (
                <div
                  key={a.id}
                  className="flex items-center gap-3 p-3 rounded border border-line bg-bg-base/40 hover:bg-bg-raised/50 transition-colors"
                >
                  <div
                    className="w-9 h-9 rounded flex items-center justify-center shrink-0"
                    style={{ background: `${color}22`, color }}
                  >
                    <Icon size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-ink font-medium leading-tight">{a.titulo}</p>
                    <p className="text-xs text-ink-muted leading-tight mt-0.5 truncate">
                      {a.detalhe}
                    </p>
                  </div>
                  <span className="text-xs text-ink-dim shrink-0">{a.tempo}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="inline-block w-2 h-2 rounded-full"
        style={{ background: color }}
      />
      <span className="text-xs text-ink-muted">{label}</span>
    </div>
  );
}
