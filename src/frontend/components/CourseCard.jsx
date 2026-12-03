import { ArrowUpRight, Clock3, Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const tones = ['tone-green', 'tone-violet', 'tone-blue', 'tone-orange'];

export function CourseCard({ course, completed = [] }) {
  const lessons = course.modules?.flatMap((module) => module.lessons || []) || [];
  const done = lessons.filter((item) => completed.includes(item.slug)).length;
  const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  const tone = tones[(course.slug?.length || 0) % tones.length];

  return <article className={`course-card ${tone}`}>
    <Link to={`/cursos/${course.slug}`} className="course-card-link" aria-label={`Ver ${course.name}`}>
      <div className="course-art"><span className="course-code">{course.tag}</span><span className="art-glow" /><span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" /><ArrowUpRight size={18} className="course-arrow" /></div>
      <div className="course-card-body"><div className="course-card-meta"><span>{course.category}</span><span className="dot-separator">·</span><span>{course.level}</span></div><h3>{course.name}</h3><p>{course.description}</p><div className="course-card-stats"><span><Layers3 size={14} /> {course.moduleCount} módulos</span><span><Clock3 size={14} /> {course.durationHours}h</span></div>
      {done > 0 && <div className="course-progress"><div><span>Seu progresso</span><strong>{percent}%</strong></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div></div>}
      </div>
    </Link>
  </article>;
}

export function CourseGrid({ courses = [], completed = [] }) {
  if (!courses.length) return <div className="empty-grid">Nenhum curso corresponde à busca.</div>;
  return <div className="course-grid">{courses.map((course) => <CourseCard key={course.slug} course={course} completed={completed} />)}</div>;
}

export function getLessons(course) {
  return course?.modules?.flatMap((module) => module.lessons.map((item) => ({ ...item, moduleTitle: module.title, moduleSlug: module.slug }))) || [];
}
