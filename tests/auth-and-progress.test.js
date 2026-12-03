const request = require('supertest');
const { Sequelize } = require('sequelize');
const app = require('../src/app');
const { sequelize, User, Role, Progress, LessonNote, ExerciseAttempt, StudyPlan, GamificationEvent } = require('../src/models');
const migration = require('../src/database/migrations/202612020001-create-identity-and-progress.cjs');
const learningSupportMigration = require('../src/database/migrations/202612030001-create-learning-support.cjs');
const exerciseMigration = require('../src/database/migrations/202612030002-create-exercise-attempts.cjs');
const studyPlanMigration = require('../src/database/migrations/202612030003-create-study-plans.cjs');
const gamificationMigration = require('../src/database/migrations/202612030004-create-gamification-events.cjs');
const seedAccessControl = require('../src/database/seeders/202612020002-seed-access-control.cjs');

beforeAll(async () => {
  await migration.up(sequelize.getQueryInterface(), Sequelize);
  await learningSupportMigration.up(sequelize.getQueryInterface(), Sequelize);
  await exerciseMigration.up(sequelize.getQueryInterface(), Sequelize);
  await studyPlanMigration.up(sequelize.getQueryInterface(), Sequelize);
  await gamificationMigration.up(sequelize.getQueryInterface(), Sequelize);
  await seedAccessControl.up(sequelize.getQueryInterface(), Sequelize);
});

afterEach(async () => {
  await Progress.destroy({ where: {} });
  await LessonNote.destroy({ where: {} });
  await ExerciseAttempt.destroy({ where: {} });
  await StudyPlan.destroy({ where: {} });
  await GamificationEvent.destroy({ where: {} });
  await User.destroy({ where: {} });
});

afterAll(async () => {
  await sequelize.close();
});

describe('API de autenticação e progresso', () => {
  test('lista o catálogo demonstrativo sem autenticação', async () => {
    const response = await request(app).get('/api/courses');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(12);
    expect(response.body.reduce((count, course) => count + course.moduleCount, 0)).toBe(24);
    expect(response.body.reduce((count, course) => count + course.lessonCount, 0)).toBe(48);
    expect(response.body[0].modules[0].lessons[0].exercise.answerIndex).toBeUndefined();
  });

  test('valida cadastro, salva hash e emite JWT no login', async () => {
    const registration = await request(app).post('/api/register').send({
      name: '  Ana Estudante  ',
      email: ' ANA@EXAMPLE.COM ',
      password: 'senha-segura-123',
      role: 'admin',
    });
    expect(registration.status).toBe(201);

    const user = await User.findOne({ where: { email: 'ana@example.com' } });
    expect(user.name).toBe('Ana Estudante');
    expect(user.passwordHash).not.toBe('senha-segura-123');
    expect(await user.getRoles()).toEqual([expect.objectContaining({ code: 'student' })]);

    const login = await request(app).post('/api/login').send({ email: 'ana@example.com', password: 'senha-segura-123' });
    expect(login.status).toBe(200);
    expect(login.body).toEqual({ token: expect.any(String), name: 'Ana Estudante' });
  });

  test('bloqueia progresso sem token e persiste conclusão autorizada', async () => {
    await request(app).post('/api/register').send({ name: 'Bia Aluna', email: 'bia@example.com', password: 'senha-segura-123' });
    const login = await request(app).post('/api/login').send({ email: 'bia@example.com', password: 'senha-segura-123' });

    expect((await request(app).get('/api/progress')).status).toBe(401);
    const headers = { Authorization: `Bearer ${login.body.token}` };
    expect((await request(app).post('/api/progress').set(headers).send({ lesson: 'js-99' })).status).toBe(400);
    expect((await request(app).post('/api/progress').set(headers).send({ lesson: 'js-0' })).status).toBe(200);
    expect((await request(app).post('/api/progress').set(headers).send({ lesson: 'js-0' })).status).toBe(200);
    expect((await request(app).get('/api/progress').set(headers)).body).toEqual(['javascript-variaveis']);
  });

  test('salva anotações, perfil e tentativas no banco da conta', async () => {
    await request(app).post('/api/register').send({ name: 'Dani Aluna', email: 'dani@example.com', password: 'senha-segura-123' });
    const login = await request(app).post('/api/login').send({ email: 'dani@example.com', password: 'senha-segura-123' });
    const headers = { Authorization: `Bearer ${login.body.token}` };

    const note = await request(app).put('/api/notes/javascript-variaveis').set(headers).send({ content: 'Revisar const e let.' });
    expect(note.status).toBe(200);
    expect((await request(app).get('/api/notes/javascript-variaveis').set(headers)).body.content).toBe('Revisar const e let.');

    const profile = await request(app).patch('/api/profile').set(headers).send({ name: 'Dani Rocha' });
    expect(profile.status).toBe(200);
    expect(profile.body.name).toBe('Dani Rocha');

    const answer = await request(app).post('/api/exercises/javascript-variaveis/attempt').set(headers).send({ selectedAnswer: 0 });
    expect(answer.status).toBe(201);
    expect(answer.body).toMatchObject({ correct: true, explanation: expect.any(String) });
    expect((await request(app).get('/api/exercises/history').set(headers)).body).toHaveLength(1);
  });

  test('persiste o plano semanal e valida dias duplicados', async () => {
    await request(app).post('/api/register').send({ name: 'Eva Aluna', email: 'eva@example.com', password: 'senha-segura-123' });
    const login = await request(app).post('/api/login').send({ email: 'eva@example.com', password: 'senha-segura-123' });
    const headers = { Authorization: `Bearer ${login.body.token}` };
    const saved = await request(app).put('/api/study-plan').set(headers).send({ hours: 2.5, days: ['Seg', 'Qui', 'Sáb'] });
    expect(saved.status).toBe(200);
    expect((await request(app).get('/api/study-plan').set(headers)).body).toMatchObject({ hours: 2.5, days: ['Seg', 'Qui', 'Sáb'] });
    expect((await request(app).put('/api/study-plan').set(headers).send({ hours: 2, days: ['Seg', 'Seg'] })).status).toBe(400);
  });

  test('concede XP apenas uma vez por aula e exercício correto', async () => {
    await request(app).post('/api/register').send({ name: 'Fabi Aluna', email: 'fabi@example.com', password: 'senha-segura-123' });
    const login = await request(app).post('/api/login').send({ email: 'fabi@example.com', password: 'senha-segura-123' });
    const headers = { Authorization: `Bearer ${login.body.token}` };
    await request(app).post('/api/progress').set(headers).send({ lesson: 'javascript-variaveis' });
    await request(app).post('/api/progress').set(headers).send({ lesson: 'javascript-variaveis' });
    await request(app).post('/api/exercises/javascript-variaveis/attempt').set(headers).send({ selectedAnswer: 0 });
    await request(app).post('/api/exercises/javascript-variaveis/attempt').set(headers).send({ selectedAnswer: 0 });
    const game = await request(app).get('/api/gamification').set(headers);
    expect(game.status).toBe(200);
    expect(game.body.xp).toBe(35);
    expect(game.body.level).toBe(1);
    const user = await User.findOne({ where: { email: 'fabi@example.com' } });
    expect(await GamificationEvent.count({ where: { userId: user.id } })).toBe(2);
  });

  test('recusa senha que ultrapassa 72 bytes em UTF-8', async () => {
    const response = await request(app).post('/api/register').send({
      name: 'Caio Aluno', email: 'caio@example.com', password: 'á'.repeat(40),
    });
    expect(response.status).toBe(400);
    expect(response.body.code).toBe('VALIDATION_ERROR');
  });

  test('expõe documentação OpenAPI e interface Swagger', async () => {
    const spec = await request(app).get('/api/openapi.json');
    expect(spec.status).toBe(200);
    expect(spec.body.paths['/api/login']).toBeDefined();
    expect(spec.body.paths['/api/gamification']).toBeDefined();
    expect(spec.body.paths['/api/gamification/ranking']).toBeDefined();
    expect((await request(app).get('/api/docs/')).status).toBe(200);
  });
});

test('migration atualiza banco legado sem perder progresso e cria chave estrangeira', async () => {
  const legacy = new Sequelize({ dialect: 'sqlite', storage: ':memory:', logging: false });
  try {
    await legacy.query('CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT UNIQUE, password TEXT)');
    await legacy.query('CREATE TABLE progress (user_id INTEGER, lesson TEXT, PRIMARY KEY (user_id, lesson))');
    await legacy.query("INSERT INTO users(name,email,password) VALUES('Usuário legado','legacy@example.com','hash-legado')");
    await legacy.query("INSERT INTO progress(user_id,lesson) VALUES(1,'js-0')");

    await migration.up(legacy.getQueryInterface(), Sequelize);
    await seedAccessControl.up(legacy.getQueryInterface(), Sequelize);

    const oldUser = await legacy.query('SELECT id, password FROM users WHERE email = ?', {
      replacements: ['legacy@example.com'], type: Sequelize.QueryTypes.SELECT,
    });
    const oldProgress = await legacy.query('SELECT user_id, lesson FROM progress', { type: Sequelize.QueryTypes.SELECT });
    const foreignKeys = await legacy.query('PRAGMA foreign_key_list("progress")', { type: Sequelize.QueryTypes.SELECT });
    const oldUserRole = await legacy.query('SELECT user_id FROM user_roles WHERE user_id = 1', { type: Sequelize.QueryTypes.SELECT });

    expect(oldUser[0].password).toBe('hash-legado');
    expect(oldProgress).toEqual([{ user_id: 1, lesson: 'js-0' }]);
    expect(foreignKeys).toEqual(expect.arrayContaining([expect.objectContaining({ table: 'users', from: 'user_id', to: 'id' })]));
    expect(oldUserRole).toHaveLength(1);
  } finally {
    await legacy.close();
  }
});
