const progressService = require('../services/progress-service');

async function list(req, res) {
  return res.json(await progressService.listForUser(req.user.id));
}

async function complete(req, res) {
  await progressService.completeLesson(req.user.id, req.body?.lesson);
  return res.json({ ok: true });
}

module.exports = { list, complete };
