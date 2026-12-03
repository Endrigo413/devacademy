import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, Check, CheckCircle2, ChevronDown, ChevronRight, CirclePlay, Clock3, Code2, FileText, Layers3, ListChecks, LockKeyhole, MessageCircle, NotebookPen, RotateCcw, Save, Search, Send, ShieldAlert, Sparkles, TerminalSquare, VideoOff } from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api } from './api';
import { useAuth } from './auth-context';
import { useApi } from './hooks/use-api';
import { CourseGrid, getLessons } from './components/CourseCard';
import { EmptyState, ErrorState, LoadingState, PageHeader } from './components/Layout';

const levelOrder = ['Iniciante', 'Intermediário', 'Avançado'];
const MonacoEditor = lazy(() => import('@monaco-editor/react'));
const coursePercent = (course, completed) => {
  const all = getLessons(course);
  return all.length ? Math.round(all.filter((lesson) => completed.includes(lesson.slug)).length / all.length * 100) : 0;
};

function YouTubePlayer({ video }) {
  return <section className="video-player video-player-live"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /><div className="video-credit"><strong>{video.title}</strong><span>Vídeo de {video.channel} · incorporação consultada em {video.verifiedAt}</span><a href={video.originalUrl} target="_blank" rel="noreferrer">Abrir no YouTube</a></div></section>;
}

export function DashboardPage() {
  const { user } = useAuth();
  const courses = useApi('/courses');
  const progress = useApi('/progress');
  const certificates = useApi('/certificates');
  const gamification = useApi('/gamification');
  const done = progress.data || [];
  const list = courses.data || [];
  const inProgress = list.filter((course) => coursePercent(course, done) > 0 && coursePercent(course, done) < 100);
  const nextCourse = inProgress[0] || list.find((course) => coursePercent(course, done) < 100);
  const nextLesson = nextCourse && getLessons(nextCourse).find((lesson) => !done.includes(lesson.slug));
  const completedCourses = list.filter((course) => coursePercent(course, done) === 100);

  if (courses.loading || progress.loading || gamification.loading) return <LoadingState label="Preparando sua jornada..." />;
  if (courses.error || progress.error || gamification.error) return <ErrorState message={courses.error?.message || progress.error?.message || gamification.error?.message} retry={() => { courses.reload(); progress.reload(); gamification.reload(); }} />;

  return <div className="dashboard-page"><div className="welcome-banner"><div className="welcome-copy"><p className="eyebrow"><span className="pulse-dot" /> SEU ESPAÇO DE APRENDIZADO</p><h1>Olá, {user?.name?.split(' ')[0] || 'estudante'}! <span className="wave">✳</span></h1><p>Pronto para continuar aprendendo? Um passo de cada vez já faz diferença.</p><Link to={nextCourse && nextLesson ? `/aula/${nextCourse.slug}/${nextLesson.slug}` : '/cursos'} className="button button-primary">{nextLesson ? 'Continuar estudando' : 'Encontrar um curso'} <ArrowRight size={16} /></Link></div><div className="welcome-art"><span className="welcome-orbit" /><span className="welcome-glyph">&lt;<b>/</b>&gt;</span><span className="welcome-floating float-top"><Code2 size={15} /> const ideia = prática;</span><span className="welcome-floating float-bottom"><CheckCircle2 size={15} /> Progresso salvo</span></div></div>
    <div className="stats-grid"><article className="stat-card"><span className="stat-icon green"><BookOpen size={17} /></span><div><small>Aulas concluídas</small><strong>{done.length}</strong><span>de {list.reduce((sum, course) => sum + course.lessonCount, 0)} no catálogo</span></div></article><article className="stat-card"><span className="stat-icon purple"><Layers3 size={17} /></span><div><small>Cursos em andamento</small><strong>{inProgress.length}</strong><span>com progresso registrado</span></div></article><article className="stat-card"><span className="stat-icon blue"><BadgeCheck size={17} /></span><div><small>XP acumulado</small><strong>{gamification.data.xp}</strong><span>Nível {gamification.data.level} · ofensiva de {gamification.data.streakDays} dias</span></div></article><article className="stat-card stat-card-note"><span className="stat-icon orange"><Sparkles size={17} /></span><div><small>Cursos concluídos</small><strong>{completedCourses.length}</strong><span>{certificates.data?.length || 0} certificados emitidos</span></div></article></div>
    <div className="dashboard-section-head"><div><p className="eyebrow">RETOME SUA TRILHA</p><h2>Continue de onde parou</h2></div><Link to="/cursos" className="text-link">Explorar catálogo <ArrowRight size={15} /></Link></div>
    {nextCourse && nextLesson ? <section className="continue-card"><div className="continue-art"><span>{nextCourse.tag}</span><div className="continue-grid-lines" /></div><div className="continue-info"><div className="course-card-meta"><span>{nextCourse.category}</span><span className="dot-separator">·</span><span>{nextCourse.level}</span></div><h3>{nextCourse.name}</h3><p>{nextLesson.title} <span>· {nextLesson.durationMinutes} min</span></p><div className="progress-track wide"><span style={{ width: `${coursePercent(nextCourse, done)}%` }} /></div><small>{coursePercent(nextCourse, done)}% concluído</small></div><Link className="button button-outline continue-action" to={`/aula/${nextCourse.slug}/${nextLesson.slug}`}>Retomar <ArrowRight size={15} /></Link></section> : <EmptyState icon={BookOpen} title="Você chegou ao fim do catálogo atual" description="Os cursos completos estão disponíveis no catálogo; novas trilhas serão publicadas conforme o conteúdo ficar pronto." action={<Link to="/cursos" className="button button-outline">Ver cursos</Link>} />}
    <div className="dashboard-section-head section-gap"><div><p className="eyebrow">SEU PROGRESSO, DE VERDADE</p><h2>Em andamento</h2></div></div>{inProgress.length ? <CourseGrid courses={inProgress.slice(0, 3)} completed={done} /> : <p className="muted-copy">Ainda não há um curso em andamento. Escolha uma aula para começar.</p>}
  </div>;
}

export function CatalogPage() {
  const { data, loading, error, reload } = useApi('/courses');
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [level, setLevel] = useState('Todos os níveis');
  const [category, setCategory] = useState('Todas as áreas');
  useEffect(() => setQuery(searchParams.get('q') || ''), [searchParams]);
  const categories = [...new Set((data || []).map((course) => course.category))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const filtered = useMemo(() => (data || []).filter((course) => {
    const matches = `${course.name} ${course.category} ${course.description}`.toLowerCase().includes(query.toLowerCase());
    return matches && (level === 'Todos os níveis' || course.level === level) && (category === 'Todas as áreas' || course.category === category);
  }), [data, query, level, category]);

  return <div><PageHeader eyebrow="CATÁLOGO DE APRENDIZADO" title="Cursos para construir seu próximo passo." description="Conteúdo autoral em português, organizado do fundamento à prática." action={<span className="catalog-count"><strong>{data?.length || 0}</strong> cursos</span>} />
    <div className="catalog-toolbar"><label className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por tecnologia ou tema" aria-label="Buscar cursos" /></label><label className="select-box"><span className="sr-only">Filtrar por nível</span><select value={level} onChange={(event) => setLevel(event.target.value)}><option>Todos os níveis</option>{levelOrder.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={16} /></label><label className="select-box"><span className="sr-only">Filtrar por área</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option>Todas as áreas</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={16} /></label></div>
    {loading ? <LoadingState label="Carregando cursos..." /> : error ? <ErrorState message={error.message} retry={reload} /> : <><div className="catalog-summary"><span>Mostrando <strong>{filtered.length}</strong> de {data.length} cursos</span><span><span className="catalog-dot" /> Conteúdo disponível</span></div><CourseGrid courses={filtered} /></>}
  </div>;
}

export function CourseDetailPage() {
  const { slug } = useParams();
  const { data: course, loading, error, reload } = useApi(`/courses/${slug}`);
  const progress = useApi('/progress');
  if (loading || progress.loading) return <LoadingState label="Abrindo a trilha..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  const lessons = getLessons(course);
  const done = progress.data || [];
  const firstLesson = lessons.find((lesson) => !done.includes(lesson.slug)) || lessons[0];

  return <div className="course-detail"><Link to="/cursos" className="back-link"><ArrowLeft size={15} /> Todos os cursos</Link><div className="detail-hero"><div className="detail-hero-copy"><div className="course-card-meta"><span>{course.category}</span><span className="dot-separator">·</span><span>{course.level}</span></div><h1>{course.name}</h1><p>{course.description}</p><div className="detail-facts"><span><Layers3 size={15} /> {course.moduleCount} módulos</span><span><BookOpen size={15} /> {course.lessonCount} aulas</span><span><Clock3 size={15} /> {course.durationHours} horas</span></div><Link className="button button-primary button-large" to={`/aula/${course.slug}/${firstLesson.slug}`}>{done.length ? 'Continuar curso' : 'Começar curso'} <ArrowRight size={16} /></Link></div><div className="detail-art"><span className="detail-art-tag">{course.tag}</span><span className="detail-art-line" /><span className="detail-art-orbit" /></div></div>
    <div className="detail-columns"><section className="panel detail-outline"><div className="panel-heading"><div><p className="eyebrow">SEQUÊNCIA DE APRENDIZADO</p><h2>Conteúdo do curso</h2></div><span className="pill pill-green">{course.lessonCount} aulas</span></div>{course.modules.map((module, moduleIndex) => <div className="module-block" key={module.slug}><div className="module-heading"><span className="module-number">{String(moduleIndex + 1).padStart(2, '0')}</span><div><h3>{module.title}</h3><small>{module.lessons.length} aulas</small></div></div>{module.lessons.map((lesson, index) => <Link key={lesson.slug} to={`/aula/${course.slug}/${lesson.slug}`} className="outline-lesson"><span className={`lesson-state ${done.includes(lesson.slug) ? 'lesson-done' : ''}`}>{done.includes(lesson.slug) ? <Check size={13} /> : <CirclePlay size={14} />}</span><span className="outline-lesson-main"><strong>{lesson.title}</strong><small>{lesson.summary}</small></span><span className="lesson-minutes">{lesson.durationMinutes} min</span><ChevronRight size={15} /></Link>)}</div>)}</section><aside className="detail-side"><section className="panel"><p className="eyebrow">O QUE VOCÊ VAI APRENDER</p><ul className="objective-list">{course.objectives.map((item) => <li key={item}><CheckCircle2 size={16} />{item}</li>)}</ul></section><section className="panel prerequisites-panel"><p className="eyebrow">PRÉ-REQUISITOS</p>{course.prerequisites.length ? course.prerequisites.map((item) => <span className="pill" key={item}>{item}</span>) : <p className="muted-copy">Nenhum pré-requisito. Comece do zero.</p>}</section><div className="video-notice"><VideoOff size={18} /><span><strong>Videoaulas indisponíveis</strong><small>O curso está disponível em texto e exemplos. Nenhum vídeo externo foi associado sem confirmação de disponibilidade.</small></span></div></aside></div>
  </div>;
}

export function LessonPage() {
  const { courseSlug, lessonSlug } = useParams();
  const { user } = useAuth();
  const { data: course, loading, error, reload } = useApi(`/courses/${courseSlug}`);
  const { data: progress, loading: progressLoading, reload: reloadProgress } = useApi('/progress');
  const [note, setNote] = useState('');
  const [noteStatus, setNoteStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const lessons = getLessons(course);
  const index = lessons.findIndex((lesson) => lesson.slug === lessonSlug);
  const lesson = lessons[index];

  useEffect(() => {
    if (!lessonSlug) return;
    setNote(''); setNoteStatus('');
    api(`/notes/${lessonSlug}`).then((result) => setNote(result.content)).catch((problem) => setNoteStatus(problem.message));
  }, [lessonSlug]);

  async function saveNote() {
    setSaving(true); setNoteStatus('');
    try { await api(`/notes/${lessonSlug}`, { method: 'PUT', body: { content: note } }); setNoteStatus('Anotação salva'); }
    catch (problem) { setNoteStatus(problem.message); }
    finally { setSaving(false); }
  }

  async function complete() {
    try {
      await api('/progress', { method: 'POST', body: { lesson: lesson.slug } });
      await reloadProgress();
      if (lessons[index + 1]) navigate(`/aula/${courseSlug}/${lessons[index + 1].slug}`);
    } catch (problem) { setNoteStatus(problem.message); }
  }

  if (loading || progressLoading) return <LoadingState label="Carregando aula..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  if (!lesson) return <ErrorState message="Esta aula não faz parte do curso selecionado." retry={() => navigate(`/cursos/${courseSlug}`)} />;
  const done = (progress || []).includes(lesson.slug);
  const previous = lessons[index - 1]; const next = lessons[index + 1];

  return <div className="study-page"><div className="study-topline"><Link to={`/cursos/${courseSlug}`} className="back-link"><ArrowLeft size={15} /> {course.name}</Link><span className="study-position">Aula {index + 1} de {lessons.length}</span></div><div className="study-layout"><aside className="study-sidebar panel"><div className="study-sidebar-title"><p className="eyebrow">CONTEÚDO DO CURSO</p><h2>{course.name}</h2><div className="progress-track"><span style={{ width: `${coursePercent(course, progress || [])}%` }} /></div><small>{coursePercent(course, progress || [])}% concluído</small></div>{course.modules.map((module) => <div className="study-module" key={module.slug}><p>{module.title}</p>{module.lessons.map((item) => <Link to={`/aula/${courseSlug}/${item.slug}`} key={item.slug} className={`study-lesson-link ${item.slug === lessonSlug ? 'study-lesson-active' : ''}`}><span>{(progress || []).includes(item.slug) ? <CheckCircle2 size={15} /> : <CirclePlay size={14} />}</span>{item.title}</Link>)}</div>)}</aside><article className="study-content"><div className="lesson-eyebrow"><span className="pill pill-violet">{lesson.moduleTitle}</span><span><Clock3 size={14} /> {lesson.durationMinutes} min de leitura</span></div><h1>{lesson.title}</h1><p className="lesson-summary">{lesson.summary}</p>{lesson.video ? <YouTubePlayer video={lesson.video} /> : <div className="video-player"><div className="video-player-grid" /><div className="video-empty-icon"><VideoOff size={22} /></div><strong>Videoaula ainda não disponível</strong><span>Esta aula tem conteúdo teórico e exemplos escritos. Vídeos serão adicionados apenas quando houver uma fonte pública autorizada.</span></div>}<section className="lesson-theory"><h2><FileText size={18} /> Conteúdo da aula</h2><p>{lesson.content}</p><div className="code-example"><div className="code-example-top"><span><TerminalSquare size={14} /> exemplo.{lesson.language === 'javascript' ? 'js' : lesson.language === 'python' ? 'py' : lesson.language === 'html' ? 'html' : lesson.language === 'css' ? 'css' : lesson.language === 'sql' ? 'sql' : 'txt'}</span><span>{lesson.language}</span></div><pre><code>{lesson.code}</code></pre></div></section>{lesson.exercise && <section className="exercise-callout"><div><span className="feature-icon purple"><ListChecks size={18} /></span><div><strong>Hora de praticar</strong><p>Responda uma questão e receba uma explicação imediata.</p></div></div><Link to={`/exercicios?curso=${courseSlug}&aula=${lessonSlug}`} className="button button-outline">Abrir exercício <ArrowRight size={15} /></Link></section>}<section className="notes-panel panel"><div className="panel-heading"><div><p className="eyebrow">SEU CADERNO</p><h2><NotebookPen size={18} /> Anotações pessoais</h2></div><span className="private-label"><LockKeyhole size={13} /> Privado</span></div><textarea value={note} onChange={(event) => { setNote(event.target.value); setNoteStatus(''); }} maxLength={10000} placeholder="Anote uma ideia, uma dúvida ou um exemplo para revisar depois..." aria-label="Anotações da aula" /><div className="note-footer"><span className={noteStatus.includes('salva') ? 'success-text' : ''} role="status">{noteStatus || `${note.length}/10.000 caracteres`}</span><button className="button button-outline button-small" onClick={saveNote} disabled={saving}>{saving ? 'Salvando...' : 'Salvar anotação'} <Save size={14} /></button></div></section><section className="discussion-empty"><MessageCircle size={17} /><span><strong>Discussões desta aula</strong><small>O fórum ainda não foi publicado. As conversas aparecerão aqui quando a comunidade estiver disponível.</small></span></section><div className="lesson-pagination">{previous ? <Link to={`/aula/${courseSlug}/${previous.slug}`} className="button button-quiet"><ArrowLeft size={15} /> Aula anterior</Link> : <span />}{next ? <button onClick={complete} className="button button-primary">{done ? 'Próxima aula' : 'Concluir e avançar'} <ArrowRight size={15} /></button> : <button onClick={complete} className="button button-primary">{done ? <Check size={15} /> : <CheckCircle2 size={15} />}{done ? 'Curso concluído' : 'Concluir aula'}</button>}</div></article></div></div>;
}

export function ExercisesPage() {
  const { data: courses, loading, error, reload } = useApi('/courses');
  const [searchParams] = useSearchParams();
  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState(null);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const history = useApi('/exercises/history');
  const exercises = (courses || []).flatMap((course) => getLessons(course).filter((lesson) => lesson.exercise).map((lesson) => ({ ...lesson, course })));

  useEffect(() => {
    const lessonSlug = searchParams.get('aula');
    if (lessonSlug && exercises.length) setSelected(exercises.find((item) => item.slug === lessonSlug) || exercises[0]);
    else if (exercises.length && !selected) setSelected(exercises[0]);
  }, [searchParams, exercises.length]);

  async function submit() {
    if (answer === null || !selected) return;
    setBusy(true);
    try {
      const feedback = await api(`/exercises/${selected.slug}/attempt`, { method: 'POST', body: { selectedAnswer: answer } });
      setResult(feedback); history.reload();
    } catch (problem) { setResult({ error: problem.message }); }
    finally { setBusy(false); }
  }

  if (loading) return <LoadingState label="Preparando exercícios..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  const total = history.data?.length || 0;
  const correct = history.data?.filter((item) => item.isCorrect).length || 0;

  return <div><PageHeader eyebrow="PRÁTICA ATIVA" title="Exercícios" description="Responda, receba feedback e consulte seu histórico real de tentativas." action={<div className="exercise-score"><strong>{correct}/{total}</strong><span>acertos nas tentativas</span></div>} />
    {!exercises.length ? <EmptyState icon={ListChecks} title="Nenhum exercício disponível" description="As atividades aparecerão aqui quando forem publicadas junto às aulas." /> : <div className="exercise-workspace"><aside className="panel exercise-list"><p className="eyebrow">QUESTÕES PUBLICADAS</p>{exercises.map((item) => <button key={item.slug} className={`exercise-list-item ${selected?.slug === item.slug ? 'exercise-selected' : ''}`} onClick={() => { setSelected(item); setAnswer(null); setResult(null); }}><span className="exercise-list-icon">Q</span><span><strong>{item.title}</strong><small>{item.course.name}</small></span><ChevronRight size={15} /></button>)}</aside><section className="panel exercise-panel">{selected && <><div className="exercise-top"><span className="pill pill-violet">Múltipla escolha</span><Link to={`/aula/${selected.course.slug}/${selected.slug}`} className="text-link">Rever aula <ArrowUpRight size={14} /></Link></div><p className="eyebrow">{selected.course.name} · {selected.moduleTitle}</p><h2>{selected.exercise.prompt}</h2><div className="answer-options">{selected.exercise.options.map((option, index) => <button key={option} onClick={() => { setAnswer(index); setResult(null); }} className={`answer-option ${answer === index ? 'answer-selected' : ''} ${result && answer === index ? result.correct ? 'answer-correct' : 'answer-wrong' : ''}`} disabled={Boolean(result)}><span className="answer-letter">{String.fromCharCode(65 + index)}</span>{option}{result && answer === index && (result.correct ? <CheckCircle2 size={17} /> : <ShieldAlert size={17} />)}</button>)}</div>{result && <div className={`feedback-box ${result.correct ? 'feedback-success' : result.error ? 'feedback-error' : 'feedback-neutral'}`} role="status"><strong>{result.error || (result.correct ? 'Boa! Resposta correta.' : 'Ainda não. Revise o conceito e tente em outra questão.')}</strong>{result.explanation && <p>{result.explanation}</p>}</div>}<div className="exercise-submit-row"><small>{result ? 'Tentativa registrada na sua conta.' : 'O feedback explica o conceito depois da resposta.'}</small><button className="button button-primary" disabled={answer === null || busy || Boolean(result)} onClick={submit}>{busy ? 'Verificando...' : result ? 'Tentativa salva' : 'Enviar resposta'} <Send size={15} /></button></div></>}</section></div>}
  </div>;
}

export function EditorPage() {
  const { data: courses, loading, error, reload } = useApi('/courses');
  const [searchParams] = useSearchParams();
  const course = courses?.find((item) => item.slug === searchParams.get('curso')) || courses?.[0];
  const lessons = getLessons(course);
  const lesson = lessons.find((item) => item.slug === searchParams.get('aula')) || lessons.find((item) => item.code) || lessons[0];
  const storageKey = `devacademy.code.${lesson?.slug || 'workspace'}`;
  const [code, setCode] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!lesson) return;
    setCode(localStorage.getItem(`devacademy.code.${lesson.slug}`) ?? lesson.code ?? '');
    setStatus('');
  }, [lesson?.slug, lesson?.code]);

  if (loading) return <LoadingState label="Abrindo o editor..." />;
  if (error) return <ErrorState message={error.message} retry={reload} />;
  if (!lesson) return <EmptyState icon={Code2} title="Não há exemplos de código" description="O editor será ativado quando uma aula trouxer um exemplo para praticar." />;
  const language = ({ javascript: 'javascript', jsx: 'javascript', python: 'python', html: 'html', css: 'css', sql: 'sql', bash: 'shell' })[lesson.language] || 'plaintext';

  function save() { localStorage.setItem(storageKey, code); setStatus('Código salvo neste navegador.'); }
  function reset() { setCode(lesson.code || ''); localStorage.removeItem(storageKey); setStatus('Exemplo original restaurado.'); }

  return <div><PageHeader eyebrow="OFICINA DE CÓDIGO" title="Editor de código" description="Edite exemplos reais das aulas no Monaco. O código fica neste navegador." action={<Link to={`/aula/${course.slug}/${lesson.slug}`} className="button button-outline"><BookOpen size={15} /> Abrir aula</Link>} />
    <div className="editor-controls panel"><label><span>Curso</span><select value={course.slug} onChange={(event) => { const next = courses.find((item) => item.slug === event.target.value); window.location.search = `?curso=${next.slug}`; }}>{courses.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select><ChevronDown size={15} /></label><label><span>Exemplo</span><select value={lesson.slug} onChange={(event) => { window.location.search = `?curso=${course.slug}&aula=${event.target.value}`; }}>{lessons.filter((item) => item.code).map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select><ChevronDown size={15} /></label><span className="editor-lang">{language}</span></div><section className="monaco-panel"><div className="monaco-top"><span><span className="file-dot" /> {lesson.slug}.{language === 'javascript' ? 'js' : language === 'python' ? 'py' : language === 'html' ? 'html' : language === 'css' ? 'css' : language === 'sql' ? 'sql' : 'txt'}</span><span className="monaco-status">{status || 'Pronto para editar'}</span></div><Suspense fallback={<div className="monaco-loading">Carregando o editor Monaco...</div>}><MonacoEditor height="470px" language={language} theme="vs-dark" value={code} onChange={(value) => { setCode(value || ''); setStatus('Alterações não salvas'); }} options={{ minimap: { enabled: false }, fontSize: 14, lineNumbers: 'on', roundedSelection: false, scrollBeyondLastLine: false, automaticLayout: true, padding: { top: 18 }, tabSize: 2, wordWrap: 'on' }} /></Suspense><div className="monaco-footer"><span><LockKeyhole size={13} /> A execução de código não está habilitada; não enviamos código arbitrário ao servidor.</span><div><button className="button button-quiet button-small" onClick={reset}><RotateCcw size={14} /> Restaurar</button><button className="button button-primary button-small" onClick={save}><Save size={14} /> Salvar código</button></div></div></section>
  </div>;
}
