const courses = require('../data/catalog');

function publicCourse(course) {
  const { lessons, ...details } = course;
  return {
    ...details,
    modules: course.modules.map((module) => ({
      ...module,
      lessons: module.lessons.map((item) => {
        const { legacyKey, exercise, ...publicLesson } = item;
        return {
          ...publicLesson,
          ...(exercise ? { exercise: { prompt: exercise.prompt, options: exercise.options } } : {}),
        };
      }),
    })),
  };
}

function listCourses(req, res) {
  return res.json(courses.map(publicCourse));
}

function getCourse(req, res) {
  const course = courses.find((item) => item.slug === req.params.slug || item.id === req.params.slug);
  if (!course) return res.status(404).json({ error: 'Curso não encontrado.', code: 'COURSE_NOT_FOUND' });
  return res.json(publicCourse(course));
}

module.exports = { listCourses, getCourse };
