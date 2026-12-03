const gamification = require('../services/gamification-service');

async function profile(req, res) { return res.json(await gamification.profile(req.user.id)); }
async function ranking(req, res) { return res.json(await gamification.ranking()); }

module.exports = { profile, ranking };
