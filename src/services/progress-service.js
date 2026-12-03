const { Progress } = require('../models');
const AppError = require('../utils/app-error');
const courses = require('../data/catalog');
const gamification = require('./gamification-service');

const lessons = courses.flatMap((course) => course.lessons);

function findLesson(key) {
  return lessons.find((item) => item.slug === key || item.legacyKey === key);
}

function isValidLesson(lesson) {
  return typeof lesson === 'string' && Boolean(findLesson(lesson));
}

async function listForUser(userId) {
  const records = await Progress.findAll({ where: { userId }, attributes: ['lesson'], raw: true });
  return records.map((record) => findLesson(record.lesson)?.slug || record.lesson);
}

async function completeLesson(userId, lesson) {
  const resolvedLesson = findLesson(lesson);
  if (!resolvedLesson) throw new AppError('Aula inválida.', 400, 'INVALID_LESSON');
  await Progress.findOrCreate({ where: { userId, lesson: resolvedLesson.slug }, defaults: { userId, lesson: resolvedLesson.slug } });
  await gamification.award(userId, `lesson:${resolvedLesson.slug}`, 'lesson', 25);
}

module.exports = { listForUser, completeLesson, isValidLesson, findLesson };
