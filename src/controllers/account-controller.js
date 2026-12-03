const { LessonNote, Certificate, StudyPlan, User } = require('../models');
const courses = require('../data/catalog');
const AppError = require('../utils/app-error');

function profile(req, res) {
  return res.json({
    id: req.user.id,
    name: req.user.name,
    email: req.user.email,
    roles: (req.user.roles || []).map((role) => role.code),
  });
}

async function updateProfile(req, res) {
  try {
    await req.user.update(req.validatedBody);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      throw new AppError('Este e-mail já está em uso.', 409, 'EMAIL_IN_USE');
    }
    throw error;
  }
  return profile(req, res);
}

function resolveLesson(slug) {
  return courses.flatMap((course) => course.lessons).find((lesson) => lesson.slug === slug);
}

async function getNote(req, res) {
  if (!resolveLesson(req.params.lessonSlug)) throw new AppError('Aula não encontrada.', 404, 'LESSON_NOT_FOUND');
  const note = await LessonNote.findOne({ where: { userId: req.user.id, lessonSlug: req.params.lessonSlug } });
  return res.json({ content: note?.content || '', updatedAt: note?.updatedAt || null });
}

async function saveNote(req, res) {
  if (!resolveLesson(req.params.lessonSlug)) throw new AppError('Aula não encontrada.', 404, 'LESSON_NOT_FOUND');
  const { content } = req.body || {};
  if (typeof content !== 'string' || content.length > 10000) {
    throw new AppError('A anotação deve ser texto com até 10.000 caracteres.', 400, 'VALIDATION_ERROR');
  }
  const [note] = await LessonNote.findOrCreate({
    where: { userId: req.user.id, lessonSlug: req.params.lessonSlug },
    defaults: { userId: req.user.id, lessonSlug: req.params.lessonSlug, content },
  });
  if (note.content !== content) await note.update({ content });
  return res.json({ content: note.content, updatedAt: note.updatedAt });
}

async function certificates(req, res) {
  const rows = await Certificate.findAll({ where: { userId: req.user.id }, order: [['issuedAt', 'DESC']] });
  return res.json(rows.map((row) => ({
    code: row.code,
    courseName: row.courseName,
    courseSlug: row.courseSlug,
    workloadHours: row.workloadHours,
    issuedAt: row.issuedAt,
  })));
}

async function verifyCertificate(req, res) {
  const certificate = await Certificate.findOne({
    where: { code: req.params.code.trim().toUpperCase() },
    include: [{ model: User, as: 'user', attributes: ['name'] }],
  });
  if (!certificate) {
    return res.status(404).json({ valid: false, message: 'Nenhum certificado foi encontrado com esse código.' });
  }
  return res.json({
    valid: true,
    code: certificate.code,
    student: certificate.user?.name || 'Aluno DevAcademy',
    courseName: certificate.courseName,
    workloadHours: certificate.workloadHours,
    issuedAt: certificate.issuedAt,
  });
}

async function getStudyPlan(req, res) {
  const [plan] = await StudyPlan.findOrCreate({ where: { userId: req.user.id }, defaults: { userId: req.user.id, hours: 1, days: '[]' } });
  return res.json({ hours: plan.hours, days: JSON.parse(plan.days), updatedAt: plan.updatedAt });
}

async function saveStudyPlan(req, res) {
  const { hours, days } = req.body || {};
  const allowed = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  if (typeof hours !== 'number' || hours < 0.5 || hours > 8 || !Array.isArray(days) || days.some((day) => !allowed.includes(day)) || new Set(days).size !== days.length) {
    throw new AppError('Informe horas entre 0,5 e 8 e dias válidos, sem repetição.', 400, 'VALIDATION_ERROR');
  }
  const [plan] = await StudyPlan.findOrCreate({ where: { userId: req.user.id }, defaults: { userId: req.user.id, hours, days: JSON.stringify(days) } });
  await plan.update({ hours, days: JSON.stringify(days) });
  return res.json({ hours: plan.hours, days, updatedAt: plan.updatedAt });
}

module.exports = { profile, updateProfile, getNote, saveNote, certificates, verifyCertificate, getStudyPlan, saveStudyPlan };
