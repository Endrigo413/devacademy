import { useEffect, useState } from 'react';
import { ArrowRight, Award, BookOpen, BriefcaseBusiness, CalendarCheck2, CalendarDays, Check, CircleHelp, Clock3, ExternalLink, FileBadge2, FolderGit2, LockKeyhole, MessageCircle, Search, ShieldCheck, Sparkles, Target, Trophy, UsersRound } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from './api';
import { useAuth } from './auth-context';
import { useApi } from './hooks/use-api';
import { getLessons } from './components/CourseCard';
import { EmptyState, ErrorState, LoadingState, PageHeader } from './components/Layout';

export function AssessmentsPage() {
  const attempts = useApi('/exercises/history');
  if (attempts.loading) return <LoadingState label="Buscando seu histórico..." />;
  if (attempts.error) return <ErrorState message={attempts.error.message} retry={attempts.reload} />;
  const count = attempts.data?.length || 0;
  const correct = attempts.data?.filter((item) => item.isCorrect).length || 0;
  return <div><PageHeader eyebrow="AVALIAÇÕES" title="Seu conhecimento em contexto." description="Acompanhe suas respostas e pratique nos exercícios vinculados às aulas." />
    <div className="stats-grid assessment-stats"><article className="stat-card"><span className="stat-icon purple"><CircleHelp size={17} /></span><div><small>Tentativas de exercícios</small><strong>{count}</strong><span>salvas na sua conta</span></div></article><article className="stat-card"><span className="stat-icon green"><Check size={17} /></span><div><small>Respostas corretas</small><strong>{correct}</strong><span>{count ? `${Math.round(correct / count * 100)}% de acerto` : 'sem tentativas ainda'}</span></div></article></div>
    <div className="panel assessment-panel"><div className="panel-heading"><div><p className="eyebrow">PROVAS DE MÓDULO E FINAIS</p><h2>Avaliações publicadas</h2></div><span className="pill">Ainda não publicadas</span></div><EmptyState icon={FileBadge2} title="Nenhuma prova está disponível ainda" description="Não há avaliações formais cadastradas. As tentativas de exercícios abaixo são reais e podem ser refeitas." action={<Link to="/exercicios" className="button button-outline">Ir para exercícios <ArrowRight size={15} /></Link>} /></div>
    {count > 0 && <section className="history-section"><div className="dashboard-section-head"><div><p className="eyebrow">ATIVIDADE REGISTRADA</p><h2>Tentativas recentes</h2></div><Link className="text-link" to="/exercicios">Praticar <ArrowRight size={14} /></Link></div><div className="history-list">{attempts.data.slice(0, 8).map((attempt) => <Link key={attempt.id} to={`/avaliacoes/${attempt.id}/resultado`} className="history-item"><span className={`history-mark ${attempt.isCorrect ? 'mark-good' : 'mark-retry'}`}>{attempt.isCorrect ? <Check size={15} /> : <CircleHelp size={15} />}</span><span><strong>{attempt.lessonSlug}</strong><small>{new Date(attempt.createdAt).toLocaleString('pt-BR')}</small></span><span className={attempt.isCorrect ? 'success-text' : 'muted-copy'}>{attempt.isCorrect ? 'Correta' : 'Revisar resposta'}</span></Link>)}</div></section>}
  </div>;
}

export function AssessmentResultPage() {
  const { id } = useParams();
  const { data, loading, error, reload } = useApi('/exercises/history');
  if (loading) return <LoadingState label="Carregando resultado..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  const attempt = data?.find((item) => String(item.id) === id);
  if (!attempt) return <div><PageHeader eyebrow="RESULTADO" title="Tentativa não encontrada" /><EmptyState icon={FileBadge2} title="Este resultado não está no seu histórico" description="Resultados são privados à conta que respondeu o exercício." action={<Link className="button button-outline" to="/avaliacoes">Voltar às avaliações</Link>} /></div>;
  return <div><Link to="/avaliacoes" className="back-link">← Voltar ao histórico</Link><div className="result-card panel"><span className={`result-badge ${attempt.isCorrect ? 'result-good' : 'result-retry'}`}>{attempt.isCorrect ? <Check size={21} /> : <CircleHelp size={21} />}</span><p className="eyebrow">TENTATIVA REGISTRADA</p><h1>{attempt.isCorrect ? 'Resposta correta.' : 'Continue praticando.'}</h1><p>Questão da aula <strong>{attempt.lessonSlug}</strong></p><div className="result-facts"><span>Alternativa selecionada <strong>{String.fromCharCode(65 + attempt.selectedAnswer)}</strong></span><span>Data <strong>{new Date(attempt.createdAt).toLocaleString('pt-BR')}</strong></span></div><Link to="/exercicios" className="button button-primary">Praticar outro exercício <ArrowRight size={15} /></Link></div></div>;
}

export function CertificatesPage() {
  const { data, loading, error, reload } = useApi('/certificates');
  if (loading) return <LoadingState label="Consultando certificados..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  return <div><PageHeader eyebrow="CONQUISTAS ACADÊMICAS" title="Certificados" description="Certificados só aparecem após conclusão e aprovação verificadas." action={<Link to="/validar" className="button button-outline"><ShieldCheck size={15} /> Validar código</Link>} />
    {data?.length ? <div className="certificate-grid">{data.map((item) => <article className="certificate-card panel" key={item.code}><Award size={21} /><p className="eyebrow">DEVACADEMY</p><h2>{item.courseName}</h2><p>{item.workloadHours} horas · emitido em {new Date(item.issuedAt).toLocaleDateString('pt-BR')}</p><code>{item.code}</code><Link to={`/validar?codigo=${item.code}`} className="text-link">Verificar autenticidade <ExternalLink size={14} /></Link></article>)}</div> : <EmptyState icon={Award} title="Nenhum certificado emitido ainda" description="A emissão automática depende de cursos com avaliações e critérios de conclusão publicados. Esses requisitos ainda estão sendo construídos." action={<Link to="/cursos" className="button button-outline">Explorar cursos <ArrowRight size={15} /></Link>} />}
  </div>;
}

export function CertificateVerifyPage() {
  const { code: routeCode } = useParams();
  const [code, setCode] = useState(routeCode || new URLSearchParams(window.location.search).get('codigo') || '');
  const [state, setState] = useState({ busy: false, data: null, error: '' });
  async function verify(event) {
    event.preventDefault(); setState({ busy: true, data: null, error: '' });
    try { setState({ busy: false, data: await api(`/certificates/verify/${encodeURIComponent(code.trim())}`), error: '' }); }
    catch (error) { setState({ busy: false, data: null, error: error.message }); }
  }
  return <div className="public-page verify-page"><Link to="/" className="brand-mark"><span className="brand-icon">&lt;/&gt;</span><span className="brand-name">dev<span>academy</span></span></Link><div className="verify-card panel"><span className="verify-icon"><ShieldCheck size={23} /></span><p className="eyebrow">VERIFICAÇÃO PÚBLICA</p><h1>Autenticidade do certificado</h1><p>Informe o código impresso no certificado para consultar o registro da plataforma.</p><form onSubmit={verify} className="verify-form"><label htmlFor="certificate-code">Código de verificação</label><input id="certificate-code" value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} minLength={6} maxLength={32} required placeholder="Ex.: DA-2026-ABC123" /><button className="button button-primary" disabled={state.busy}>{state.busy ? 'Consultando...' : 'Verificar código'} <Search size={15} /></button></form>{state.error && <div className="inline-alert" role="status">{state.error}</div>}{state.data && <div className="certificate-valid"><ShieldCheck size={19} /><div><strong>Certificado autêntico</strong><span>{state.data.courseName} · {state.data.workloadHours} horas · {new Date(state.data.issuedAt).toLocaleDateString('pt-BR')}</span></div></div>}<Link to="/" className="text-link verify-home">Voltar ao DevAcademy <ArrowRight size={14} /></Link></div></div>;
}

const tracks = [
  { title: 'Primeiros passos na programação', description: 'Entenda problemas, algoritmos e a estrutura de uma página web.', courses: ['logica-programacao', 'html', 'css'] },
  { title: 'Desenvolvedor Front-end', description: 'Estruture, estilize e dê comportamento a interfaces web.', courses: ['html', 'css', 'javascript', 'react'] },
  { title: 'Desenvolvedor Back-end Node.js', description: 'Construa serviços web com JavaScript no servidor e dados relacionais.', courses: ['javascript', 'nodejs', 'express', 'api-rest', 'sql'] },
  { title: 'Desenvolvedor Full Stack', description: 'Combine interface, aplicação de servidor, API e persistência.', courses: ['html', 'css', 'javascript', 'react', 'nodejs', 'express', 'sql', 'git-github'] },
  { title: 'Desenvolvedor Python', description: 'Aprenda a linguagem, decomponha soluções e organize dados.', courses: ['logica-programacao', 'python', 'sql', 'git-github'] },
  { title: 'Banco de dados relacionais', description: 'Modele informações e consulte relações com SQL.', courses: ['logica-programacao', 'sql', 'api-rest'] },
  { title: 'Git e colaboração', description: 'Registre alterações com intenção e prepare mudanças para revisão.', courses: ['git-github', 'html', 'javascript'] },
  { title: 'APIs REST', description: 'Modele recursos HTTP, valide entradas e trate respostas de forma consistente.', courses: ['javascript', 'nodejs', 'express', 'api-rest'] },
  { title: 'Containers e entrega', description: 'Prepare aplicações e entenda imagens, volumes e redes Docker.', courses: ['git-github', 'nodejs', 'api-rest', 'docker'] },
  { title: 'Lógica e algoritmos', description: 'Pratique decomposição, decisões, repetições e funções.', courses: ['logica-programacao', 'javascript', 'python'] },
  { title: 'Interfaces web acessíveis', description: 'Estruture conteúdo semântico e construa uma interface responsiva.', courses: ['html', 'css', 'react'] },
  { title: 'Aplicações de página única', description: 'Trabalhe estado, componentes e organização de interfaces com React.', courses: ['javascript', 'react', 'css'] },
  { title: 'Serviços orientados a dados', description: 'Construa um serviço, modele consultas e valide o contrato da API.', courses: ['nodejs', 'express', 'sql', 'api-rest'] },
  { title: 'Fundamentos para projetos web', description: 'Passe de uma página estruturada a uma aplicação com interface e API.', courses: ['html', 'css', 'javascript', 'react', 'api-rest'] },
  { title: 'Integração e operação de serviços', description: 'Versione e empacote serviços com uma API e persistência relacional.', courses: ['git-github', 'api-rest', 'sql', 'docker'] },
];

const careers = [
  { title: 'Desenvolvedor front-end', description: 'Implementa interfaces web que transformam dados e requisitos em experiências acessíveis.', responsibilities: ['Compor telas com componentes', 'Integrar interface a APIs', 'Cuidar de semântica e responsividade'], skills: ['HTML semântico', 'CSS responsivo', 'JavaScript', 'React'], courses: ['html', 'css', 'javascript', 'react'] },
  { title: 'Desenvolvedor back-end Node.js', description: 'Modela serviços, contratos HTTP e acesso a dados para aplicações.', responsibilities: ['Projetar endpoints', 'Validar e autorizar requisições', 'Tratar falhas e persistência'], skills: ['Node.js', 'Express', 'REST', 'SQL'], courses: ['javascript', 'nodejs', 'express', 'api-rest', 'sql'] },
  { title: 'Desenvolvedor Python', description: 'Usa Python para automatizar tarefas e desenvolver aplicações e serviços.', responsibilities: ['Decompor problemas', 'Escrever rotinas legíveis', 'Trabalhar com dados e testes'], skills: ['Lógica', 'Python', 'SQL', 'Git'], courses: ['logica-programacao', 'python', 'sql', 'git-github'] },
  { title: 'Analista de dados', description: 'Organiza perguntas, consultas e informações para apoiar decisões.', responsibilities: ['Consultar dados', 'Verificar qualidade e contexto', 'Explicar resultados com clareza'], skills: ['SQL', 'Modelagem', 'Python básico', 'Comunicação'], courses: ['sql', 'python', 'logica-programacao'] },
  { title: 'Engenheiro de plataforma júnior', description: 'Ajuda equipes a empacotar e operar serviços de forma reproduzível.', responsibilities: ['Versionar mudanças', 'Construir imagens de aplicações', 'Entender redes e persistência'], skills: ['Git', 'Docker', 'HTTP', 'Linux básico'], courses: ['git-github', 'api-rest', 'docker', 'nodejs'] },
];

const formations = [
  { title: 'Fundamentos para a Web', description: 'Da estrutura da página ao comportamento no navegador.', courses: ['html', 'css', 'javascript'] },
  { title: 'Interface com React', description: 'Componentes, estado e exemplos de interface reutilizáveis.', courses: ['javascript', 'react', 'css'] },
  { title: 'Serviços Web com Node', description: 'Runtime, rotas Express, contratos REST e dados relacionais.', courses: ['javascript', 'nodejs', 'express', 'api-rest', 'sql'] },
  { title: 'Programação com Python', description: 'Lógica, estruturas da linguagem, consultas e versionamento.', courses: ['logica-programacao', 'python', 'sql', 'git-github'] },
  { title: 'Dados relacionais', description: 'Organize tabelas e escreva consultas que preservem relações.', courses: ['sql', 'api-rest'] },
  { title: 'Entrega de aplicações', description: 'Versionamento, contrato de serviço e empacotamento em containers.', courses: ['git-github', 'api-rest', 'docker'] },
];

export function CareersPage() {
  const { data: courses, loading, error, reload } = useApi('/courses');
  if (loading) return <LoadingState label="Carregando carreiras..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  return <div><PageHeader eyebrow="PAPÉIS EM TECNOLOGIA" title="Carreiras para explorar" description="Conheça responsabilidades e competências relacionadas aos cursos disponíveis. Esta orientação não representa garantia de emprego nem certificação profissional." /><div className="career-grid">{careers.map((career, index) => { const included = career.courses.map((slug) => courses.find((course) => course.slug === slug)).filter(Boolean); return <article className="career-card panel" key={career.title}><div className="career-top"><span className={`track-number track-color-${index % 4}`}>{String(index + 1).padStart(2, '0')}</span><BriefcaseBusiness size={18} /></div><h2>{career.title}</h2><p>{career.description}</p><div className="career-detail"><strong>Responsabilidades comuns</strong><ul>{career.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="career-skills"><strong>Competências para estudar</strong><div>{career.skills.map((skill) => <span className="pill" key={skill}>{skill}</span>)}</div></div><div className="career-courses"><strong>Cursos relacionados</strong><div>{included.map((course) => <Link to={`/cursos/${course.slug}`} key={course.slug}>{course.name}<ArrowRight size={13} /></Link>)}</div></div><small>Guia editorial de estudos · não é avaliação individual de prontidão</small></article>; })}</div></div>;
}

export function FormationsPage() {
  const { data: courses, loading, error, reload } = useApi('/courses');
  const { data: progress, loading: progressLoading, error: progressError, reload: reloadProgress } = useApi('/progress');
  if (loading || progressLoading) return <LoadingState label="Carregando formações..." />;
  if (error || progressError) return <ErrorState message={error?.message || progressError?.message} retry={() => { reload(); reloadProgress(); }} />;
  const completed = progress || [];
  return <div><PageHeader eyebrow="PROGRAMAS DE ESTUDO" title="Formações curriculares" description="Sequências de cursos para aprofundar fundamentos relacionados. A carga é estimada e os certificados de formação ainda não são emitidos." /><div className="formation-grid">{formations.map((formation, index) => { const included = formation.courses.map((slug) => courses.find((course) => course.slug === slug)).filter(Boolean); const total = included.reduce((sum, course) => sum + getLessons(course).length, 0); const done = included.reduce((sum, course) => sum + getLessons(course).filter((lesson) => completed.includes(lesson.slug)).length, 0); const percent = total ? Math.round(done / total * 100) : 0; return <article className="formation-card panel" key={formation.title}><div className="formation-top"><span className={`track-number track-color-${index % 4}`}>{String(index + 1).padStart(2, '0')}</span><span className="pill">Sequência editorial</span></div><h2>{formation.title}</h2><p>{formation.description}</p><div className="track-progress"><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><small>{done}/{total} aulas concluídas · {percent}%</small></div><div className="formation-course-list">{included.map((course, i) => <Link to={`/cursos/${course.slug}`} key={course.slug}><span>{String(i + 1).padStart(2, '0')}</span><strong>{course.name}</strong><small>{course.lessonCount} aulas</small><ArrowRight size={14} /></Link>)}</div><small className="muted-copy">Carga sugerida: {included.reduce((sum, course) => sum + course.durationHours, 0)}h · sem credencial de conclusão</small></article>; })}</div></div>;
}

export function TracksPage() {
  const { data: courses, loading, error, reload } = useApi('/courses');
  const { data: progress, loading: progressLoading, error: progressError, reload: reloadProgress } = useApi('/progress');
  if (loading || progressLoading) return <LoadingState label="Montando as trilhas..." />;
  if (error || progressError) return <ErrorState message={error?.message || progressError?.message} retry={() => { reload(); reloadProgress(); }} />;
  const completed = progress || [];
  return <div><PageHeader eyebrow="CAMINHOS RECOMENDADOS" title="Trilhas de aprendizagem" description="Quinze sequências editoriais, com etapas ligadas ao catálogo e progresso calculado pelas aulas concluídas." /><div className="track-grid">{tracks.map((track, index) => { const included = track.courses.map((slug) => courses.find((course) => course.slug === slug)).filter(Boolean); const totalLessons = included.reduce((sum, course) => sum + getLessons(course).length, 0); const doneLessons = included.reduce((sum, course) => sum + getLessons(course).filter((lesson) => completed.includes(lesson.slug)).length, 0); const percentage = totalLessons ? Math.round(doneLessons / totalLessons * 100) : 0; let nextStep = false; return <article className="track-card panel" key={track.title}><div className="track-card-top"><span className={`track-number track-color-${index % 4}`}>{String(index + 1).padStart(2, '0')}</span><span className="pill">{included.length} cursos</span></div><h2>{track.title}</h2><p>{track.description}</p><div className="track-progress"><div className="progress-track"><span style={{ width: `${percentage}%` }} /></div><small>{doneLessons}/{totalLessons} aulas · {percentage}%</small></div><div className="track-course-list track-map">{included.map((course, i) => { const courseLessons = getLessons(course); const courseDone = courseLessons.filter((lesson) => completed.includes(lesson.slug)).length; const state = courseDone === courseLessons.length ? 'done' : courseDone ? 'active' : !nextStep ? (nextStep = true, 'next') : 'available'; const stateLabel = state === 'done' ? 'Concluído' : state === 'active' ? 'Em andamento' : state === 'next' ? 'Próximo curso sugerido' : 'Disponível'; return <Link className={`track-step track-step-${state}`} to={`/cursos/${course.slug}`} key={course.slug}><span className="track-node">{state === 'done' ? <Check size={14} /> : String(i + 1).padStart(2, '0')}</span><span className="track-step-copy"><strong>{course.name}</strong><small>{stateLabel} · {courseDone}/{courseLessons.length} aulas</small></span><ArrowRight size={14} /></Link>; })}</div><small className="muted-copy">Carga sugerida: {included.reduce((sum, course) => sum + course.durationHours, 0)}h · sequência editorial</small></article>; })}</div><p className="section-footnote">As trilhas usam cursos disponíveis e não bloqueiam conteúdo. Carreiras, formações certificadas e desbloqueio por pré-requisito ainda estão pendentes.</p></div>;
}

export function ProfilePage() {
  const { user, refreshProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [status, setStatus] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => setForm({ name: user?.name || '', email: user?.email || '' }), [user]);
  async function save(event) {
    event.preventDefault(); setStatus(''); setError(''); setBusy(true);
    try { await api('/profile', { method: 'PATCH', body: form }); await refreshProfile(); setStatus('Perfil atualizado.'); }
    catch (problem) { setError(problem.message); }
    finally { setBusy(false); }
  }
  return <div><PageHeader eyebrow="SUA CONTA" title="Perfil do aluno" description="Atualize o nome e o e-mail associados à sua conta." /><div className="profile-layout"><section className="panel profile-form-panel"><div className="profile-large-avatar">{user?.name?.slice(0, 1)?.toUpperCase() || 'A'}</div><form className="profile-form" onSubmit={save}><label>Nome completo<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required minLength={2} maxLength={120} /></label><label>E-mail<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label><div className="profile-readonly"><LockKeyhole size={14} /><span>Papel atual: <strong>{user?.roles?.join(', ') || 'student'}</strong></span></div>{status && <p className="success-text" role="status">{status}</p>}{error && <p className="inline-alert" role="alert">{error}</p>}<button className="button button-primary" disabled={busy}>{busy ? 'Salvando...' : 'Salvar alterações'}</button></form></section><aside className="panel profile-note"><span className="feature-icon green"><ShieldCheck size={18} /></span><h3>Seus dados, protegidos</h3><p>As alterações são salvas no banco de dados da plataforma. Sua senha nunca aparece nesta tela.</p><p className="muted-copy">Para trocar a senha ou recuperar acesso, o fluxo ainda será implementado.</p></aside></div></div>;
}

export function AchievementsPage() {
  const game = useApi('/gamification'); const ranking = useApi('/gamification/ranking'); const certificates = useApi('/certificates');
  if (game.loading || ranking.loading || certificates.loading) return <LoadingState label="Carregando suas conquistas..." />;
  if (game.error || ranking.error || certificates.error) return <ErrorState message={game.error?.message || ranking.error?.message || certificates.error?.message} retry={() => { game.reload(); ranking.reload(); certificates.reload(); }} />;
  return <div><PageHeader eyebrow="RECONHECIMENTO" title="Conquistas e ranking" description="XP e medalhas são calculados a partir de eventos persistidos; cada aula e exercício correto pontua uma vez." /><div className="stats-grid"><article className="stat-card"><span className="stat-icon green"><Sparkles size={17} /></span><div><small>XP acumulado</small><strong>{game.data.xp}</strong><span>Nível {game.data.level}</span></div></article><article className="stat-card"><span className="stat-icon purple"><CalendarCheck2 size={17} /></span><div><small>Ofensiva atual</small><strong>{game.data.streakDays} dias</strong><span>com atividade registrada</span></div></article><article className="stat-card"><span className="stat-icon blue"><Award size={17} /></span><div><small>Certificados</small><strong>{certificates.data?.length || 0}</strong><span>registrados no banco</span></div></article></div><section className="achievement-list panel"><div className="panel-heading"><div><p className="eyebrow">MEDALHAS</p><h2>Conquistas por atividade</h2></div><Trophy size={18} /></div>{game.data.achievements.map((item) => <article className={`achievement-row ${item.unlocked ? 'achievement-unlocked' : ''}`} key={item.code}><span className="achievement-icon"><Award size={16} /></span><span><strong>{item.title}</strong><small>{item.description}</small></span><span className="pill">{item.unlocked ? 'Desbloqueada' : 'Em progresso'}</span></article>)}</section><div className="dashboard-section-head section-gap"><div><p className="eyebrow">MISSÕES</p><h2>Metas desta semana</h2></div></div><div className="mission-grid">{game.data.missions.map((mission) => <article className="panel mission-card" key={mission.code}><div><Target size={17} /><strong>{mission.title}</strong></div><div className="progress-track"><span style={{ width: `${Math.min(100, mission.progress / mission.goal * 100)}%` }} /></div><small>{mission.progress}/{mission.goal} atividades</small></article>)}</div><section className="achievement-list panel ranking-panel"><div className="panel-heading"><div><p className="eyebrow">ALUNOS DA PLATAFORMA</p><h2>Ranking por XP</h2></div><UsersRound size={18} /></div>{ranking.data.length ? ranking.data.map((row) => <article className="achievement-row" key={row.position}><span className="ranking-position">{String(row.position).padStart(2, '0')}</span><span><strong>{row.name}</strong><small>Estudante</small></span><span className="pill pill-green">{row.xp} XP</span></article>) : <p className="muted-copy">O ranking aparecerá quando estudantes registrarem atividades.</p>}</section></div>;
}

export function ProjectsPage() {
  const { data: courses, loading, error, reload } = useApi('/courses');
  if (loading) return <LoadingState label="Carregando propostas de projeto..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  const ideas = [
    { title: 'Algoritmo de rotina semanal', course: 'logica-programacao', description: 'Transforme uma lista de tarefas em um plano ordenado e explique as regras de prioridade.' },
    { title: 'Página de apresentação acessível', course: 'html', description: 'Crie uma página semântica com navegação clara, formulário e texto alternativo.' },
    { title: 'API de catálogo', course: 'express', description: 'Modele endpoints REST com validação, status HTTP e tratamento centralizado de erros.' },
    { title: 'Consulta de matrículas', course: 'sql', description: 'Modele relações e produza um relatório agrupado com JOIN e COUNT.' },
  ];
  return <div><PageHeader eyebrow="APRENDER CONSTRUINDO" title="Projetos práticos" description="Ideias de escopo para transformar os fundamentos dos cursos em trabalho próprio." /><div className="project-grid">{ideas.map((idea, index) => { const course = courses.find((item) => item.slug === idea.course); return <article className="project-card panel" key={idea.title}><div className="project-number">PROJETO {String(index + 1).padStart(2, '0')}</div><span className="project-icon"><FolderGit2 size={20} /></span><h2>{idea.title}</h2><p>{idea.description}</p>{course && <Link to={`/cursos/${course.slug}`} className="text-link">Estudar {course.name} <ArrowRight size={14} /></Link>}<div className="project-status"><span className="pill">Proposta de prática</span><small>Envio de repositório ainda não disponível</small></div></article>; })}</div></div>;
}

export function CommunityPage() {
  return <div><PageHeader eyebrow="APRENDER EM CONJUNTO" title="Comunidade" description="Discussões vinculadas a cursos e aulas, com moderação e respostas marcadas como solução." /><EmptyState icon={MessageCircle} title="O fórum ainda não está publicado" description="Não há discussões para mostrar. Comentários serão liberados quando as ferramentas de moderação e denúncia estiverem ativas." />
  </div>;
}

export function CalendarPage() {
  const key = 'devacademy.study-plan';
  const [plan, setPlan] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) || { hours: 1, days: [] }; } catch { return { hours: 1, days: [] }; } });
  const [saved, setSaved] = useState(false);
  const weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  function toggle(day) { setPlan((current) => ({ ...current, days: current.days.includes(day) ? current.days.filter((item) => item !== day) : [...current.days, day] })); setSaved(false); }
  function save(event) { event.preventDefault(); localStorage.setItem(key, JSON.stringify(plan)); setSaved(true); }
  return <div><PageHeader eyebrow="ROTINA DE APRENDIZADO" title="Planejamento de estudos" description="Defina uma meta simples para organizar seus próximos momentos de estudo." /><div className="planning-layout"><form onSubmit={save} className="panel planning-form"><p className="eyebrow">MEU PLANO SEMANAL</p><label>Horas por sessão<input type="number" min="0.5" max="8" step="0.5" value={plan.hours} onChange={(event) => { setPlan({ ...plan, hours: Number(event.target.value) }); setSaved(false); }} /></label><fieldset><legend>Dias disponíveis</legend><div className="weekday-picker">{weekdays.map((day) => <button type="button" key={day} className={plan.days.includes(day) ? 'weekday-selected' : ''} aria-pressed={plan.days.includes(day)} onClick={() => toggle(day)}>{day}</button>)}</div></fieldset><button className="button button-primary">{saved ? 'Plano salvo' : 'Salvar plano'} <CalendarCheck2 size={16} /></button><small className="muted-copy">Este plano fica salvo neste navegador. Sincronização com sua conta ainda não está disponível.</small></form><section className="panel calendar-preview"><div className="panel-heading"><div><p className="eyebrow">VISÃO DA SEMANA</p><h2>Seu compromisso com o aprendizado</h2></div><CalendarDays size={19} /></div>{plan.days.length ? <><div className="week-bars">{weekdays.map((day) => <div key={day} className={plan.days.includes(day) ? 'week-day planned' : 'week-day'}><span>{day}</span><i style={{ height: plan.days.includes(day) ? `${Math.max(22, Math.min(plan.hours * 28, 100))}%` : '8%' }} /><small>{plan.days.includes(day) ? `${plan.hours}h` : '—'}</small></div>)}</div><p className="plan-total"><Target size={16} /> Meta semanal <strong>{(plan.hours * plan.days.length).toLocaleString('pt-BR')}h</strong></p></> : <EmptyState icon={CalendarDays} title="Escolha seus dias" description="Selecione os dias disponíveis para montar sua meta semanal." />}</section></div></div>;
}

export function PersistentCalendarPage() {
  const [plan, setPlan] = useState({ hours: 1, days: [] });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const { data, loading, error, reload } = useApi('/study-plan');
  const weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  useEffect(() => { if (data) setPlan({ hours: data.hours, days: data.days }); }, [data]);
  function toggle(day) { setPlan((current) => ({ ...current, days: current.days.includes(day) ? current.days.filter((item) => item !== day) : [...current.days, day] })); setSaved(false); }
  async function save(event) {
    event.preventDefault(); setSaving(true); setSaved(false);
    try { await api('/study-plan', { method: 'PUT', body: plan }); setSaved(true); reload(); }
    catch (problem) { setSaved(problem.message); }
    finally { setSaving(false); }
  }
  if (loading) return <LoadingState label="Carregando seu plano de estudos..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  return <div><PageHeader eyebrow="ROTINA DE APRENDIZADO" title="Planejamento de estudos" description="Sua meta semanal fica associada à conta e pode ser retomada em outro dispositivo." /><div className="planning-layout"><form onSubmit={save} className="panel planning-form"><p className="eyebrow">MEU PLANO SEMANAL</p><label>Horas por sessão<input type="number" min="0.5" max="8" step="0.5" value={plan.hours} onChange={(event) => { setPlan({ ...plan, hours: Number(event.target.value) }); setSaved(false); }} /></label><fieldset><legend>Dias disponíveis</legend><div className="weekday-picker">{weekdays.map((day) => <button type="button" key={day} className={plan.days.includes(day) ? 'weekday-selected' : ''} aria-pressed={plan.days.includes(day)} onClick={() => toggle(day)}>{day}</button>)}</div></fieldset><button className="button button-primary" disabled={saving}>{saving ? 'Salvando...' : saved === true ? 'Plano salvo' : 'Salvar plano'} <CalendarCheck2 size={16} /></button>{typeof saved === 'string' && <p className="inline-alert" role="alert">{saved}</p>}<small className="muted-copy">Plano persistido na sua conta.</small></form><section className="panel calendar-preview"><div className="panel-heading"><div><p className="eyebrow">VISÃO DA SEMANA</p><h2>Seu compromisso com o aprendizado</h2></div><CalendarDays size={19} /></div>{plan.days.length ? <><div className="week-bars">{weekdays.map((day) => <div key={day} className={plan.days.includes(day) ? 'week-day planned' : 'week-day'}><span>{day}</span><i style={{ height: plan.days.includes(day) ? `${Math.max(22, Math.min(plan.hours * 28, 100))}%` : '8%' }} /><small>{plan.days.includes(day) ? `${plan.hours}h` : '—'}</small></div>)}</div><p className="plan-total"><Target size={16} /> Meta semanal <strong>{(plan.hours * plan.days.length).toLocaleString('pt-BR')}h</strong></p></> : <EmptyState icon={CalendarDays} title="Escolha seus dias" description="Selecione os dias disponíveis para montar sua meta semanal." />}</section></div></div>;
}

export function AdminPage() {
  const { user } = useAuth();
  if (!user?.roles?.includes('admin')) return <div><PageHeader eyebrow="ÁREA RESTRITA" title="Administração" description="A gestão da plataforma exige o papel de administrador." /><EmptyState icon={LockKeyhole} title="Acesso não autorizado" description="Sua conta não tem permissões administrativas. O cadastro público cria apenas contas de aluno." /></div>;
  return <div><PageHeader eyebrow="PLATAFORMA" title="Painel administrativo" description="A área está protegida por papel; as operações de gestão ainda não foram publicadas." /><EmptyState icon={LockKeyhole} title="Ferramentas de gestão em desenvolvimento" description="Não há controles decorativos nesta página. Cursos, usuários, publicação e moderação serão conectados quando os endpoints administrativos estiverem prontos." /></div>;
}
