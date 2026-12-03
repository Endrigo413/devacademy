import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Activity, Award, BookOpen, CalendarDays, ChevronDown, Code2, Compass, GraduationCap, Layers3,
  LayoutDashboard, LogOut, Menu, MessageCircle, PanelLeftClose, PanelLeftOpen, Settings2,
  Sparkles, Trophy, UserRound, X, FolderGit2, ClipboardCheck, Moon, Search, Sun, BriefcaseBusiness,
} from 'lucide-react';
import { useAuth } from '../auth-context';

const groups = [
  { title: 'APRENDER', items: [
    { to: '/dashboard', label: 'Visão geral', icon: LayoutDashboard },
    { to: '/cursos', label: 'Explorar cursos', icon: Compass },
    { to: '/trilhas', label: 'Trilhas', icon: GraduationCap },
    { to: '/formacoes', label: 'Formações', icon: Layers3 },
    { to: '/carreiras', label: 'Carreiras', icon: BriefcaseBusiness },
  ] },
  { title: 'PRATICAR', items: [
    { to: '/exercicios', label: 'Exercícios', icon: Activity },
    { to: '/editor', label: 'Editor de código', icon: Code2 },
    { to: '/avaliacoes', label: 'Avaliações', icon: ClipboardCheck },
    { to: '/certificados', label: 'Certificados', icon: Award },
  ] },
  { title: 'COMUNIDADE', items: [
    { to: '/projetos', label: 'Projetos', icon: FolderGit2 },
    { to: '/comunidade', label: 'Discussões', icon: MessageCircle },
    { to: '/calendario', label: 'Planejamento', icon: CalendarDays },
    { to: '/conquistas', label: 'Conquistas', icon: Trophy },
  ] },
];

function Sidebar({ onNavigate, collapsed, onCollapse }) {
  const { user } = useAuth();
  return <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
    <div className="brand-row"><Link to="/dashboard" className="brand-mark" onClick={onNavigate}><span className="brand-icon">&lt;/&gt;</span><span className="brand-name">dev<span>academy</span></span></Link><button className="icon-button sidebar-collapse" onClick={onCollapse} aria-label="Recolher menu"><PanelLeftClose size={17} /></button></div>
    <div className="sidebar-scroll">
      {groups.map((group) => <div className="nav-group" key={group.title}><p className="nav-label">{group.title}</p>{group.items.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={onNavigate} className={({ isActive }) => `nav-item ${isActive ? 'nav-active' : ''}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span></NavLink>)}</div>)}
      {user?.roles?.includes('admin') && <div className="nav-group"><p className="nav-label">PLATAFORMA</p><NavLink to="/admin" onClick={onNavigate} className={({ isActive }) => `nav-item ${isActive ? 'nav-active' : ''}`}><Settings2 size={18} /><span>Administração</span></NavLink></div>}
    </div>
    <div className="sidebar-bottom"><div className="streak-card"><div className="streak-icon"><Sparkles size={17} /></div><div><strong>Aprenda no seu ritmo</strong><small>Um passo por vez já conta.</small></div></div><NavLink to="/perfil" className="profile-chip" onClick={onNavigate}><span className="avatar avatar-small">{user?.name?.slice(0, 1)?.toUpperCase() || 'A'}</span><span className="profile-chip-name"><strong>{user?.name || 'Estudante'}</strong><small>Minha conta</small></span><ChevronDown size={15} /></NavLink></div>
  </aside>;
}

export function AppLayout() {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('devacademy.theme') || 'dark');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('devacademy.theme', theme);
  }, [theme]);

  function signOut() { logout(); navigate('/'); }
  function submitSearch(event) {
    event.preventDefault();
    navigate(`/cursos?q=${encodeURIComponent(search.trim())}`);
  }
  return <div className={`app-shell ${collapsed ? 'shell-collapsed' : ''}`}>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Fechar menu" />}
    <div className={`sidebar-wrap ${mobileOpen ? 'mobile-open' : ''}`}><Sidebar onNavigate={() => setMobileOpen(false)} collapsed={collapsed} onCollapse={() => setCollapsed((v) => !v)} /></div>
    <div className="workspace">
      <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Abrir menu"><Menu size={20} /></button><span className="breadcrumb">Academy <span>/</span> aprendizado</span></div><div className="topbar-actions"><form className="global-search" role="search" onSubmit={submitSearch}><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar cursos" aria-label="Buscar cursos" /><button type="submit" aria-label="Pesquisar"><Search size={14} /></button></form><Link to="/cursos" className="topbar-link"><BookOpen size={16} /><span>Meus estudos</span></Link><button className="icon-button theme-toggle" onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} title={`Ativar tema ${theme === 'dark' ? 'claro' : 'escuro'}`} aria-label={`Ativar tema ${theme === 'dark' ? 'claro' : 'escuro'}`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button><button className="topbar-user" onClick={() => navigate('/perfil')}><span className="avatar avatar-tiny">{user?.name?.slice(0, 1)?.toUpperCase() || 'A'}</span><span className="topbar-name">{user?.name?.split(' ')[0] || 'Aluno'}</span></button><button className="icon-button logout-button" onClick={signOut} aria-label="Sair"><LogOut size={17} /></button></div></header>
      <main className="page-content"><Outlet /></main>
    </div>
  </div>;
}

export function PublicHeader() {
  const { user } = useAuth();
  return <header className="public-nav"><Link to="/" className="brand-mark"><span className="brand-icon">&lt;/&gt;</span><span className="brand-name">dev<span>academy</span></span></Link><nav><a href="#metodo">Método</a><a href="#cursos">Cursos</a><Link to="/sobre">Sobre o projeto</Link><Link to="/validar">Validar certificado</Link></nav><div className="public-actions">{user ? <Link to="/dashboard" className="button button-primary button-small">Ir para a plataforma</Link> : <><Link to="/login" className="button button-ghost button-small">Entrar</Link><Link to="/cadastro" className="button button-primary button-small">Criar conta <span>↗</span></Link></>}</div></header>;
}

export function PageHeader({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="page-description">{description}</p>}</div>{action && <div>{action}</div>}</div>;
}

export function LoadingState({ label = 'Carregando seu espaço...' }) {
  return <div className="loading-state"><span className="loader" /><p>{label}</p></div>;
}

export function ErrorState({ message, retry }) {
  return <div className="state-card state-error"><div className="state-symbol">!</div><h3>Não conseguimos carregar este conteúdo</h3><p>{message || 'Verifique sua conexão e tente novamente.'}</p>{retry && <button className="button button-outline" onClick={retry}>Tentar novamente</button>}</div>;
}

export function EmptyState({ icon: Icon = BookOpen, title, description, action }) {
  return <div className="state-card"><div className="state-icon"><Icon size={23} /></div><h3>{title}</h3><p>{description}</p>{action}</div>;
}
