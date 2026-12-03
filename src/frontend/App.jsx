import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './auth-context';
import { AppLayout, LoadingState } from './components/Layout';

const namedPage = (loadModule, name) => lazy(() => loadModule().then((module) => ({ default: module[name] })));
const LandingPage = namedPage(() => import('./pages-public'), 'LandingPage');
const AuthPage = namedPage(() => import('./pages-public'), 'AuthPage');
const AboutPage = namedPage(() => import('./pages-public'), 'AboutPage');
const DashboardPage = namedPage(() => import('./pages-learning'), 'DashboardPage');
const CatalogPage = namedPage(() => import('./pages-learning'), 'CatalogPage');
const CourseDetailPage = namedPage(() => import('./pages-learning'), 'CourseDetailPage');
const LessonPage = namedPage(() => import('./pages-learning'), 'LessonPage');
const ExercisesPage = namedPage(() => import('./pages-learning'), 'ExercisesPage');
const EditorPage = namedPage(() => import('./pages-learning'), 'EditorPage');
const AssessmentsPage = namedPage(() => import('./pages-extra'), 'AssessmentsPage');
const AssessmentResultPage = namedPage(() => import('./pages-extra'), 'AssessmentResultPage');
const CertificatesPage = namedPage(() => import('./pages-extra'), 'CertificatesPage');
const CertificateVerifyPage = namedPage(() => import('./pages-extra'), 'CertificateVerifyPage');
const TracksPage = namedPage(() => import('./pages-extra'), 'TracksPage');
const ProfilePage = namedPage(() => import('./pages-extra'), 'ProfilePage');
const AchievementsPage = namedPage(() => import('./pages-extra'), 'AchievementsPage');
const CareersPage = namedPage(() => import('./pages-extra'), 'CareersPage');
const FormationsPage = namedPage(() => import('./pages-extra'), 'FormationsPage');
const ProjectsPage = namedPage(() => import('./pages-extra'), 'ProjectsPage');
const CommunityPage = namedPage(() => import('./pages-extra'), 'CommunityPage');
const CalendarPage = namedPage(() => import('./pages-extra'), 'PersistentCalendarPage');
const AdminPage = namedPage(() => import('./pages-extra'), 'AdminPage');

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <LoadingState label="Validando sua sessão..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children || <AppLayout />;
}

export default function App() {
  const { user } = useAuth();
  return <Suspense fallback={<LoadingState label="Preparando a página..." />}><Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/sobre" element={<AboutPage />} />
    <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage mode="login" />} />
    <Route path="/cadastro" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage mode="register" />} />
    <Route path="/validar" element={<CertificateVerifyPage />} />
    <Route path="/validar/:code" element={<CertificateVerifyPage />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/cursos" element={<CatalogPage />} />
      <Route path="/cursos/:slug" element={<CourseDetailPage />} />
      <Route path="/aula/:courseSlug/:lessonSlug" element={<LessonPage />} />
      <Route path="/exercicios" element={<ExercisesPage />} />
      <Route path="/editor" element={<EditorPage />} />
      <Route path="/avaliacoes" element={<AssessmentsPage />} />
      <Route path="/avaliacoes/:id/resultado" element={<AssessmentResultPage />} />
      <Route path="/certificados" element={<CertificatesPage />} />
      <Route path="/trilhas" element={<TracksPage />} />
      <Route path="/formacoes" element={<FormationsPage />} />
      <Route path="/carreiras" element={<CareersPage />} />
      <Route path="/perfil" element={<ProfilePage />} />
      <Route path="/conquistas" element={<AchievementsPage />} />
      <Route path="/projetos" element={<ProjectsPage />} />
      <Route path="/comunidade" element={<CommunityPage />} />
      <Route path="/calendario" element={<CalendarPage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></Suspense>;
}
