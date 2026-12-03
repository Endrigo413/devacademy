const { ExerciseAttempt } = require('../models');
const { findLesson } = require('./progress-service');
const AppError = require('../utils/app-error');
const gamification = require('./gamification-service');

async function submitAnswer(userId, lessonSlug, selectedAnswer) {
  const lesson = findLesson(lessonSlug);
  if (!lesson || !lesson.exercise) throw new AppError('Exercício não encontrado.', 404, 'EXERCISE_NOT_FOUND');
  if (!Number.isInteger(selectedAnswer) || selectedAnswer < 0 || selectedAnswer >= lesson.exercise.options.length) {
    throw new AppError('Selecione uma alternativa válida.', 400, 'INVALID_ANSWER');
  }
  const isCorrect = selectedAnswer === lesson.exercise.answerIndex;
  const attempt = await ExerciseAttempt.create({ userId, lessonSlug, selectedAnswer, isCorrect });
  if (isCorrect) await gamification.award(userId, `exercise:${lessonSlug}`, 'exercise', 10);
  return { correct: isCorrect, explanation: lesson.exercise.explanation, attemptId: attempt.id };
}

async function history(userId) {
  return ExerciseAttempt.findAll({
    where: { userId },
    attributes: ['id', 'lessonSlug', 'selectedAnswer', 'isCorrect', 'createdAt'],
    order: [['createdAt', 'DESC']],
    limit: 100,
  });
}

module.exports = { submitAnswer, history };
