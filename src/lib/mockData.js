// Mock data do Klass — protótipo navegável
// Todos os IDs são fictícios e coerentes com as telas existentes.

export const usuarioAtual = {
  aluno: {
    id: "u-gabriel",
    nome: "Gabriel Neman Silva",
    email: "gabriel.silva@klass.edu",
    avatarBg: "#155DFC",
  },
  professor: {
    id: "u-carlos",
    nome: "Carlos Eduardo",
    titulo: "Prof.",
    email: "carlos.eduardo@klass.edu",
    avatarBg: "#8B5CF6",
  },
  admin: {
    id: "u-admin",
    nome: "Admin User",
    email: "admin@klass.edu",
    avatarBg: "#3F3F47",
  },
};

export const trilhas = [
  {
    id: "t-eng-software",
    titulo: "Engenharia de Software",
    nivel: "AVANÇADO",
    horas: 3200,
    categoria: "Graduação",
    descricao:
      "Formação completa cobrindo algoritmos, arquitetura de sistemas, DevOps e engenharia de dados.",
    descricaoLonga:
      "Trilha de graduação intensiva com foco em construção de sistemas resilientes em escala. Cobre fundamentos de algoritmos, modelagem de dados, arquitetura distribuída, práticas modernas de DevOps e engenharia de dados aplicada. Concluintes saem aptos a atuar como engenheiros plenos em times de produto.",
    preRequisitos: ["Ensino Médio"],
    modulos: [
      { id: "m1", numero: 1, titulo: "Lógica de Programação", nivel: "Ini", horas: 40 },
      { id: "m2", numero: 2, titulo: "Banco de Dados SQL", nivel: "Ini", horas: 80 },
      { id: "m3", numero: 3, titulo: "Backend Java", nivel: "Ini", horas: 80 },
      { id: "m4", numero: 4, titulo: "Frontend React", nivel: "Ini", horas: 80 },
      { id: "m5", numero: 5, titulo: "DevOps & Cloud", nivel: "Int", horas: 80 },
      { id: "m6", numero: 6, titulo: "Projeto Final", nivel: "Int", horas: 120 },
    ],
  },
  {
    id: "t-design-ios",
    titulo: "Design de Interfaces (iOS)",
    nivel: "INICIANTE",
    horas: 120,
    categoria: "Cursos Livres",
    descricao:
      "Fundamentos da Human Interface Guidelines (HIG), tipografia, acessibilidade e prototipagem no Figma.",
    descricaoLonga:
      "Curso prático orientado a designers iniciantes que querem criar interfaces nativas iOS seguindo as Human Interface Guidelines da Apple. Inclui exercícios de tipografia, sistema de cores, acessibilidade, microinterações e prototipagem em Figma.",
    preRequisitos: ["Nenhum"],
    modulos: [
      { id: "d1", numero: 1, titulo: "Foundation Design iOS", nivel: "Ini", horas: 30 },
      { id: "d2", numero: 2, titulo: "Tipografia e Hierarquia", nivel: "Ini", horas: 24 },
      { id: "d3", numero: 3, titulo: "Acessibilidade WCAG", nivel: "Ini", horas: 24 },
      { id: "d4", numero: 4, titulo: "Prototipagem em Figma", nivel: "Ini", horas: 42 },
    ],
  },
  {
    id: "t-ia-nlp",
    titulo: "Inteligência Artificial & NLP",
    nivel: "ESPECIALIZAÇÃO",
    horas: 360,
    categoria: "Pós-Graduação",
    descricao:
      "Processamento de linguagem natural, machine learning e integração de LLMs em sistemas corporativos.",
    descricaoLonga:
      "Especialização avançada em IA aplicada. Cobre desde fundamentos clássicos de NLP (tokenização, embeddings, modelos estatísticos) até arquiteturas transformer, fine-tuning de LLMs e integração de modelos em sistemas corporativos em produção, com ênfase em RAG, observabilidade e custo.",
    preRequisitos: ["Graduação", "Programação Python"],
    modulos: [
      { id: "i1", numero: 1, titulo: "Fundamentos de NLP", nivel: "Int", horas: 60 },
      { id: "i2", numero: 2, titulo: "Machine Learning Aplicado", nivel: "Int", horas: 80 },
      { id: "i3", numero: 3, titulo: "Modelos Transformer", nivel: "Avç", horas: 80 },
      { id: "i4", numero: 4, titulo: "LLMs em Produção", nivel: "Avç", horas: 80 },
      { id: "i5", numero: 5, titulo: "Capstone", nivel: "Avç", horas: 60 },
    ],
  },
  {
    id: "t-data-science",
    titulo: "Data Science",
    nivel: "INTERMEDIÁRIO",
    horas: 240,
    categoria: "Graduação",
    descricao:
      "Estatística aplicada, modelagem preditiva e visualização de dados com Python e R.",
    descricaoLonga:
      "Trilha que prepara o aluno para análise de dados em contextos corporativos. Estatística inferencial, álgebra linear aplicada, ETL, modelagem preditiva e storytelling com dados.",
    preRequisitos: ["Ensino Médio", "Matemática"],
    modulos: [
      { id: "ds1", numero: 1, titulo: "Estatística Aplicada", nivel: "Ini", horas: 60 },
      { id: "ds2", numero: 2, titulo: "Python para Dados", nivel: "Ini", horas: 60 },
      { id: "ds3", numero: 3, titulo: "Modelagem Preditiva", nivel: "Int", horas: 60 },
      { id: "ds4", numero: 4, titulo: "Visualização de Dados", nivel: "Int", horas: 60 },
    ],
  },
];

export const docentes = [
  {
    id: "d-joao-maria",
    nome: "João Maria",
    email: "joao.maria@klass.edu",
    especialidade: "Criptografia & algoritmos",
    status: "ativo",
    turmasCount: 2,
    avatarBg: "#3B82F6",
  },
  {
    id: "d-maria-joao",
    nome: "Maria João",
    email: "maria.joao@klass.edu",
    especialidade: "Engenharia de Software",
    status: "ativo",
    turmasCount: 3,
    avatarBg: "#3B82F6",
  },
  {
    id: "d-joao-pedro",
    nome: "João Pedro",
    email: "joao.pedro@klass.edu",
    especialidade: "Data Science",
    status: "ativo",
    turmasCount: 1,
    avatarBg: "#3B82F6",
  },
  {
    id: "d-pedro-joao",
    nome: "Pedro João",
    email: "pedro.joao@klass.edu",
    especialidade: "Jogos Online",
    status: "inativo",
    turmasCount: 0,
    avatarBg: "#3B82F6",
  },
  {
    id: "d-ada",
    nome: "Ada Lovelace",
    email: "ada.lovelace@klass.edu",
    especialidade: "Frontend & HTML/CSS",
    status: "ativo",
    turmasCount: 1,
    avatarBg: "#8B5CF6",
  },
  {
    id: "d-turing",
    nome: "Alan Turing",
    email: "alan.turing@klass.edu",
    especialidade: "Python & IA",
    status: "ativo",
    turmasCount: 1,
    avatarBg: "#10B981",
  },
  {
    id: "d-torvalds",
    nome: "Linus Torvalds",
    email: "linus.torvalds@klass.edu",
    especialidade: "Backend Java",
    status: "ativo",
    turmasCount: 1,
    avatarBg: "#F59E0B",
  },
];

export const turmasAdmin = [
  {
    id: "tu-2026-3-html",
    codigo: "Turma 2026.3 - HTML & CSS",
    categoria: "Front-End",
    professor: "Ada Lovelace",
    inicio: "2026-03-01",
    inscritos: 30,
    vagas: 20,
    status: "Inscrições abertas",
  },
  {
    id: "tu-2026-2-python",
    codigo: "Turma 2026.2 - Python",
    categoria: "Inteligência Artificial",
    professor: "Alan Turing",
    inicio: "2026-02-01",
    inscritos: 15,
    vagas: 20,
    status: "Em andamento",
  },
  {
    id: "tu-2026-1-java",
    codigo: "Turma 2026.1 - Java",
    categoria: "Back-End",
    professor: "Linus Torvalds",
    inicio: "2026-01-01",
    inscritos: 20,
    vagas: 20,
    status: "Aguardando início",
  },
];

// Turmas vistas pelo professor Carlos Eduardo (formato com código de turma estilo "25JUN01M")
export const turmasProfessor = [
  {
    id: "p-25jun01m",
    codigo: "25JUN01M",
    titulo: "Programação Orientada a Objetos com Swift",
    alunos: 28,
    horario: "Seg/Qua 14h-16h",
    proxima: "Segunda, 31 Mar",
    periodo: "Jun-Ago 2025",
    status: "ativa",
    cor: "orange",
  },
  {
    id: "p-25set01t",
    codigo: "25SET01T",
    titulo: "Foundation iOS",
    alunos: 32,
    horario: "Ter/Qui 10h-12h",
    proxima: "Terça, 1 Abr",
    periodo: "Set-Dez 2025",
    status: "ativa",
    cor: "blue",
  },
  {
    id: "p-25nov01t",
    codigo: "25NOV01T",
    titulo: "Lógica de Programação com Swift",
    alunos: 24,
    horario: "Qua/Sex 16h-18h",
    proxima: "Quarta, 2 Abr",
    periodo: "Nov 2025-Jan 2026",
    status: "ativa",
    cor: "green",
  },
  {
    id: "p-24set01m",
    codigo: "24SET01M",
    titulo: "Foundation Design iOS",
    alunos: 30,
    horario: "Seg/Qua 10h-12h",
    periodo: "Set-Nov 2024",
    status: "concluida",
    cor: "pink",
  },
  {
    id: "p-24jun02t",
    codigo: "24JUN02T",
    titulo: "Programação Orientada a Objetos com Swift",
    alunos: 26,
    horario: "Ter/Qui 14h-16h",
    periodo: "Jun-Ago 2024",
    status: "concluida",
    cor: "orange",
  },
  {
    id: "p-26mar01m",
    codigo: "26MAR01M",
    titulo: "IA: NLPs Modernas",
    alunos: 0,
    horario: "Seg/Qua 16h-18h",
    periodo: "Mar-Mai 2026",
    status: "futura",
    cor: "amber",
  },
];

// Alunos de uma turma específica (para tela "Lançar Notas")
export const alunosDaTurma = [
  { id: "al-1", nome: "Ana Costa", matricula: "10401122", nota: 8.5, frequencia: 95, status: "ok" },
  { id: "al-2", nome: "Bruno Aragão", matricula: "10401203", nota: 7.2, frequencia: 88, status: "ok" },
  { id: "al-3", nome: "Camila Diniz", matricula: "10401344", nota: 9.1, frequencia: 100, status: "ok" },
  { id: "al-4", nome: "Diego Vieira", matricula: "10401422", nota: 6.0, frequencia: 75, status: "warn" },
  { id: "al-5", nome: "Eduarda Lima", matricula: "10401501", nota: 8.8, frequencia: 92, status: "ok" },
  { id: "al-6", nome: "Felipe Mota", matricula: "10401612", nota: 5.4, frequencia: 60, status: "bad" },
  { id: "al-7", nome: "Gabriela Reis", matricula: "10401715", nota: null, frequencia: 80, status: "pending" },
  { id: "al-8", nome: "Henrique Sousa", matricula: "10401818", nota: 7.8, frequencia: 90, status: "ok" },
];

export const baseAlunos = [
  {
    id: "ba-1",
    nome: "João Maria",
    email: "joao.maria@email.com",
    trilhas: ["Engenharia de Software", "Data Science"],
    extras: 3,
    status: "ativo",
    avatarBg: "#3B82F6",
  },
  {
    id: "ba-2",
    nome: "Maria João",
    email: "maria.joao@email.com",
    trilhas: [],
    status: "pendente",
    avatarBg: "#3B82F6",
  },
  {
    id: "ba-3",
    nome: "João Pedro",
    email: "joao.pedro@email.com",
    trilhas: ["Engenharia de Software"],
    status: "ativo",
    avatarBg: "#3B82F6",
  },
  {
    id: "ba-4",
    nome: "Pedro João",
    email: "pedro.joao@email.com",
    trilhas: [],
    status: "inativo",
    avatarBg: "#3B82F6",
  },
];

// Inscrições do aluno Gabriel (visão "Minhas Inscrições")
export const minhasInscricoes = {
  finalizadas: [
    {
      id: "i-1",
      titulo: "Foundation Design iOS",
      turma: "25JUN01M",
      aproveitamento: 96,
      frequencia: 100,
      status: "aprovado",
    },
    {
      id: "i-2",
      titulo: "Introdução à Inovação e Tecnologia",
      turma: "25S2T021",
      aproveitamento: 78,
      frequencia: 78,
      status: "aprovado",
    },
    {
      id: "i-3",
      titulo: "Lógica de Programação com Swift",
      turma: "25JUN011",
      aproveitamento: 100,
      frequencia: 80,
      status: "aprovado",
    },
    {
      id: "i-4",
      titulo: "IA: NLPs Modernos - Dos fundamentos clássicos aos modelos de linguagem de grande escala",
      turma: "25NOV01T",
      aproveitamento: 100,
      frequencia: 90,
      status: "aprovado",
    },
    {
      id: "i-5",
      titulo: "Programação Orientada a Objetos com Swift",
      turma: "25SET01T",
      aproveitamento: 100,
      frequencia: 100,
      status: "aprovado",
    },
    {
      id: "i-6",
      titulo: "Foundation iOS",
      turma: "25JUL02M",
      aproveitamento: 60,
      frequencia: 100,
      status: "aprovado",
    },
    {
      id: "i-7",
      titulo: "Introdução à Inovação e Tecnologia",
      turma: "25SET01T",
      aproveitamento: 0,
      frequencia: 0,
      status: "reprovado",
    },
  ],
  outras: [
    {
      id: "i-8",
      titulo: "Lógica de Programação com Swift",
      turma: "25JUN01M",
      aproveitamento: 0,
      frequencia: 0,
      status: "desistente",
    },
    {
      id: "i-9",
      titulo: "Lógica de Programação com Swift",
      turma: "25NOV01T",
      aproveitamento: 0,
      frequencia: 0,
      status: "desistente",
    },
    {
      id: "i-10",
      titulo: "Lógica de Programação com Swift",
      turma: "25JUN01T",
      aproveitamento: 0,
      frequencia: 0,
      status: "desistente",
    },
  ],
};

// Tendência de matrículas (área chart do Dashboard Admin)
export const tendenciaMatriculas = [
  { mes: "Jan", inscricoes: 600, matriculas: 480 },
  { mes: "Fev", inscricoes: 870, matriculas: 720 },
  { mes: "Mar", inscricoes: 1080, matriculas: 980 },
  { mes: "Abr", inscricoes: 1100, matriculas: 1020 },
  { mes: "Mai", inscricoes: 1230, matriculas: 1180 },
];

// Distribuição por categoria (bar chart do Dashboard Admin)
export const distribuicaoCategoria = [
  { area: "Front-End", turmas: 620, alunos: 480 },
  { area: "Back-End", turmas: 540, alunos: 420 },
  { area: "Data Science", turmas: 340, alunos: 280 },
  { area: "IA", turmas: 220, alunos: 180 },
  { area: "Mobile", turmas: 280, alunos: 220 },
];

export const atividadesRecentes = [
  {
    id: "a-1",
    tipo: "matricula",
    titulo: "Nova matrícula aprovada",
    detalhe: "Gabriel Neman Silva em Engenharia de Software",
    tempo: "há 2 min",
  },
  {
    id: "a-2",
    tipo: "certificado",
    titulo: "Certificado emitido",
    detalhe: "Foundation Design iOS — Turma 25JUN01M",
    tempo: "há 18 min",
  },
  {
    id: "a-3",
    tipo: "nota",
    titulo: "Notas sincronizadas via n8n",
    detalhe: "Moodle → Turma 2026.2 - Python (15 alunos)",
    tempo: "há 1h",
  },
  {
    id: "a-4",
    tipo: "trilha",
    titulo: "Trilha publicada",
    detalhe: "Data Science — nível Intermediário",
    tempo: "há 3h",
  },
];

// Certificado emitido (tela MS5)
export const certificadoExemplo = {
  id: "cert-fd-ios-25jun01m",
  aluno: "Gabriel Neman Silva",
  cpf: "***.456.789-**",
  trilha: "Design de Interfaces (iOS)",
  modulo: "Foundation Design iOS",
  turma: "25JUN01M",
  cargaHoraria: 30,
  dataConclusao: "2025-08-29",
  dataEmissao: "2025-08-30",
  codigoVerificacao: "KLASS-25-08-FD7A4B2C",
  instituicao: "Universidade Presbiteriana Mackenzie",
  professor: "Ada Lovelace",
};

export const statusLabels = {
  ativo: { label: "Ativo", tone: "ok" },
  inativo: { label: "Inativo", tone: "neutral" },
  pendente: { label: "Pendente", tone: "warn" },
  aprovado: { label: "Aprovado", tone: "brand" },
  reprovado: { label: "Reprovado", tone: "bad" },
  desistente: { label: "Desistente", tone: "neutral" },
  ativa: { label: "Ativa", tone: "ok" },
  concluida: { label: "Concluída", tone: "neutral" },
  futura: { label: "Futura", tone: "warn" },
  "Inscrições abertas": { label: "Inscrições abertas", tone: "brand" },
  "Em andamento": { label: "Em andamento", tone: "ok" },
  "Aguardando início": { label: "Aguardando início", tone: "neutral" },
};
