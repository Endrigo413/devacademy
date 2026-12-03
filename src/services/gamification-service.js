const { GamificationEvent, User } = require('../models');

async function award(userId, sourceKey, eventType, points) {
  return GamificationEvent.findOrCreate({
    where: { userId, sourceKey },
    defaults: { userId, sourceKey, eventType, points },
  });
}

function consecutiveDays(days) {
  if (!days.size) return 0;
  const today = new Date();
  const cursor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const todayKey = cursor.toISOString().slice(0, 10);
  if (!days.has(todayKey)) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let streak = 0;
  while (days.has(cursor.toISOString().slice(0, 10))) { streak += 1; cursor.setUTCDate(cursor.getUTCDate() - 1); }
  return streak;
}

async function profile(userId) {
  const events = await GamificationEvent.findAll({ where: { userId }, order: [['createdAt', 'DESC']] });
  const xp = events.reduce((sum, event) => sum + event.points, 0);
  const days = new Set(events.map((event) => new Date(event.createdAt).toISOString().slice(0, 10)));
  const todayKey = new Date().toISOString().slice(0, 10);
  const weekStart = new Date(); weekStart.setDate(weekStart.getDate() - 6); weekStart.setHours(0, 0, 0, 0);
  const todayEvents = events.filter((event) => new Date(event.createdAt).toISOString().slice(0, 10) === todayKey);
  const weekEvents = events.filter((event) => new Date(event.createdAt) >= weekStart);
  const lessons = events.filter((event) => event.eventType === 'lesson').length;
  const solved = events.filter((event) => event.eventType === 'exercise').length;
  const achievements = [
    { code: 'first-lesson', title: 'Primeiro passo', description: 'Conclua sua primeira aula.', unlocked: lessons >= 1 },
    { code: 'five-lessons', title: 'Ritmo de estudo', description: 'Conclua cinco aulas diferentes.', unlocked: lessons >= 5 },
    { code: 'first-exercise', title: 'Mãos à obra', description: 'Acerte seu primeiro exercício.', unlocked: solved >= 1 },
    { code: 'five-exercises', title: 'Prática consistente', description: 'Acerte exercícios de cinco aulas distintas.', unlocked: solved >= 5 },
  ];
  return {
    xp, level: Math.floor(xp / 100) + 1, nextLevelXp: (Math.floor(xp / 100) + 1) * 100,
    streakDays: consecutiveDays(days), lessonsCompleted: lessons, exercisesSolved: solved,
    missions: [
      { code: 'daily-lesson', title: 'Conclua uma aula', goal: 1, progress: todayEvents.filter((event) => event.eventType === 'lesson').length, period: 'today' },
      { code: 'weekly-practice', title: 'Conclua cinco aulas nesta semana', goal: 5, progress: weekEvents.filter((event) => event.eventType === 'lesson').length, period: 'week' },
    ],
    achievements,
  };
}

async function ranking() {
  const users = await User.findAll({ attributes: ['id', 'name'], include: [{ model: GamificationEvent, as: 'gamificationEvents', attributes: ['points'], required: true }] });
  return users.map((user) => ({ name: user.name, xp: user.gamificationEvents.reduce((sum, event) => sum + event.points, 0) }))
    .sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name, 'pt-BR'))
    .slice(0, 10)
    .map((row, index) => ({ position: index + 1, name: row.name, xp: row.xp }));
}

module.exports = { award, profile, ranking };
