# Klass — Protótipo de UI

> Wireframe navegável de alta fidelidade do **Klass**, ERP Educacional Open Source — TCC em Sistemas de Informação · Universidade Presbiteriana Mackenzie · 2026.
>
> **Autores:** Nicolas Gonçalves · Gabriel Neman Silva · Erik Salomão Almeida · Ricardo Carvalho Paixão Brandão
> **Orientador:** Prof. Msc Thiago Graziani Traue

Este protótipo cobre 15 telas das 3 personas do sistema (Aluno, Professor, Gestor) com navegação completa e dados mockados. **Não há backend** — é uma simulação de UI/UX construída para a apresentação do pôster.

---

## Stack

- **Vite 5** + **React 18** (JavaScript / JSX)
- **Tailwind CSS 3.4** com paleta customizada extraída dos SVGs do Figma
- Componentes UI no padrão **shadcn/ui** (Button, Card, Input, Badge, Avatar, Progress, Separator)
- **React Router 6** para navegação
- **Recharts** para gráficos (Dashboards)
- **lucide-react** para ícones
- Fontes via Google Fonts: **Geist** (display/body) + **JetBrains Mono** (códigos de turma)

---

## Pré-requisitos

- **Node.js 18+** ([nodejs.org](https://nodejs.org))
- **npm** (já vem com o Node)

## Como rodar

```bash
npm install
npm run dev
```

Abre automaticamente em `http://localhost:5173`.

Para build de produção:

```bash
npm run build
npm run preview
```

---

## Como navegar (importante para a apresentação)

A landing pública abre na `/`. Para entrar nas 3 visões da plataforma:

1. Clique em **"Acessar Plataforma"** ou **"Entrar"** na landing.
2. Na tela de login, escolha a persona-demo (Aluno / Professor / Gestor) e clique em **"Acessar Klass"**.
3. Uma vez dentro, o **PersonaSwitcher** (canto superior direito de toda tela interna) permite alternar entre as 3 visões sem precisar deslogar — essencial para apresentar o sistema ao vivo na banca.

### Mapa de rotas

| Rota | Tela | Persona |
|---|---|---|
| `/` | Landing pública (Home) | Pública |
| `/login` | Login / Cadastro | Pública |
| `/admin/dashboard` | Dashboard com KPIs, tendência de matrículas e atividades | Gestor |
| `/admin/turmas` | Gestão de Turmas | Gestor |
| `/admin/trilhas` | Gestão de Trilhas (editor split) | Gestor |
| `/admin/docentes` | Corpo Docente | Gestor |
| `/admin/alunos` | Base de Alunos | Gestor |
| `/professor/dashboard` | Dashboard do Professor | Professor |
| `/professor/turmas` | Minhas Turmas (com filtros) | Professor |
| `/professor/turmas/:id/notas` | Lançar Notas (diário híbrido) | Professor |
| `/aluno/inicio` | Início (KPIs + inscrições recentes) | Aluno |
| `/aluno/catalogo` | Catálogo Acadêmico | Aluno |
| `/aluno/catalogo/:id` | Detalhe da Trilha (matriz curricular) | Aluno |
| `/aluno/inscricoes` | Minhas Inscrições | Aluno |
| `/aluno/certificado/:id` | Certificado Digital (MS5) | Aluno |

---

## Estrutura de pastas

```
src/
├── App.jsx              # Roteador principal
├── main.jsx             # Entry point
├── index.css            # Tailwind + design system Klass
├── lib/
│   ├── utils.js         # cn(), initials(), formatDate()
│   └── mockData.js      # Todos os dados fictícios do protótipo
├── components/
│   ├── KlassLogo.jsx
│   ├── PersonaSwitcher.jsx
│   ├── ui/              # Componentes shadcn-style (button, card, input, etc.)
│   ├── layouts/         # 4 layouts: Public / Admin / Professor / Aluno
│   └── shared/          # KpiCard, TurmaCard, PageHeader, etc.
└── pages/
    ├── public/          # Home + Login
    ├── admin/           # 5 telas do Gestor
    ├── professor/       # 3 telas do Professor
    └── aluno/           # 5 telas do Aluno
```

---

## Sistema de Design

A paleta foi extraída dos 10 SVGs do Figma e codificada em `tailwind.config.js`:

- **Backgrounds**: `bg-base` `#09090B` (página), `bg-surface` `#18181B` (cards), `bg-raised` `#27272A` (hover)
- **Primária**: `brand` `#155DFC` (azul), `brand-soft` `#51A2FF` (links/acento)
- **Destaque CTA**: `accent` `#F54900` (laranja institucional para edição e nova trilha)
- **Semânticas**: `ok` `#00A63E` · `warn` `#F0B100` · `bad` `#FB2C36`
- **Categóricas** (gráficos): `cat-blue` · `cat-orange` · `cat-green` · `cat-purple`

Os identificadores de turma (`25JUN01M`, `26MAR01M` etc.) usam **JetBrains Mono** com a classe utilitária `.turma-id`.

---

## Mapeamento aos Microsserviços do Artigo

O protótipo materializa os 5 Bounded Contexts descritos no artigo:

| MS | Contexto | Telas que demonstram |
|---|---|---|
| **MS1** | Identidade e Acesso | Login (com escolha de persona) |
| **MS2** | Catálogo Curricular | Gestão de Trilhas (admin) · Catálogo + Detalhe da Trilha (aluno) |
| **MS3** | Motor de Seleção | Inscrição na trilha (aluno) · Gestão de Turmas (admin) |
| **MS4** | Diário de Classe | Lançar Notas (professor) — destaque para diário híbrido (manual + n8n) |
| **MS5** | Certificação Nativa | Tela Certificado (aluno) — destaque visual para emissão client-side via React-PDF |

---

## Observações

- Todo o estado é **fake** (mock data em `src/lib/mockData.js`); não há persistência nem chamadas reais.
- Formulários simulam submissão mas não validam nem persistem.
- O certificado é uma simulação visual da saída do `@react-pdf/renderer`; em produção o PDF seria gerado client-side e o código de verificação consultado no Supabase via URL pública.
- O design é **mobile-first responsivo** — sidebar do Gestor vira drawer em telas pequenas, top navs viram sub-nav inferior.

---

## Licença

Projeto acadêmico de TCC. Desenvolvido para fins educacionais.
