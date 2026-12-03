const exerciseService = require('../services/exercise-service');

async function submit(req, res) {
  return res.status(201).json(await exerciseService.submitAnswer(req.user.id, req.params.lessonSlug, req.body?.selectedAnswer));
}

async function history(req, res) {
  const attempts = await exerciseService.history(req.user.id);
  return res.json(attempts.map((attempt) => attempt.toJSON()));
}

module.exports = { submit, history };
