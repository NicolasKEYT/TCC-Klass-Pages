import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "@/components/layouts/PublicLayout";
import AdminLayout from "@/components/layouts/AdminLayout";
import ProfessorLayout from "@/components/layouts/ProfessorLayout";
import AlunoLayout from "@/components/layouts/AlunoLayout";

import Home from "@/pages/public/Home";
import Login from "@/pages/public/Login";

import AdminDashboard from "@/pages/admin/Dashboard";
import AdminTurmas from "@/pages/admin/Turmas";
import AdminTrilhas from "@/pages/admin/Trilhas";
import AdminDocentes from "@/pages/admin/Docentes";
import AdminAlunos from "@/pages/admin/Alunos";

import ProfessorDashboard from "@/pages/professor/Dashboard";
import ProfessorMinhasTurmas from "@/pages/professor/MinhasTurmas";
import ProfessorLancarNotas from "@/pages/professor/LancarNotas";

import AlunoInicio from "@/pages/aluno/Inicio";
import AlunoCatalogo from "@/pages/aluno/Catalogo";
import AlunoDetalheTrilha from "@/pages/aluno/DetalheTrilha";
import AlunoInscricoes from "@/pages/aluno/Inscricoes";
import AlunoCertificado from "@/pages/aluno/Certificado";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Público */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="turmas" element={<AdminTurmas />} />
          <Route path="trilhas" element={<AdminTrilhas />} />
          <Route path="docentes" element={<AdminDocentes />} />
          <Route path="alunos" element={<AdminAlunos />} />
        </Route>

        {/* Professor */}
        <Route path="/professor" element={<ProfessorLayout />}>
          <Route index element={<Navigate to="/professor/dashboard" replace />} />
          <Route path="dashboard" element={<ProfessorDashboard />} />
          <Route path="turmas" element={<ProfessorMinhasTurmas />} />
          <Route path="turmas/:turmaId/notas" element={<ProfessorLancarNotas />} />
        </Route>

        {/* Aluno */}
        <Route path="/aluno" element={<AlunoLayout />}>
          <Route index element={<Navigate to="/aluno/inicio" replace />} />
          <Route path="inicio" element={<AlunoInicio />} />
          <Route path="catalogo" element={<AlunoCatalogo />} />
          <Route path="catalogo/:id" element={<AlunoDetalheTrilha />} />
          <Route path="inscricoes" element={<AlunoInscricoes />} />
          <Route path="certificado/:id" element={<AlunoCertificado />} />
        </Route>

        {/* 404 → home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
