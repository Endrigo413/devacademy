const bcrypt = require('bcryptjs');
const config = require('../src/config');
const { sequelize, User, Role, Progress, LessonNote, ExerciseAttempt, GamificationEvent } = require('../src/models');
const courses = require('../src/data/catalog');

const accounts = [
  { name: 'João', email: 'demo.aluno@devacademy.local', password: 'Aprender!2026', role: 'student' },
  { name: 'Admin Demonstração', email: 'demo.admin@devacademy.local', password: 'Administrar!2026', role: 'admin' },
];

async function seedAccount(account, role) {
  const [user] = await User.findOrCreate({
    where: { email: account.email },
    defaults: { name: account.name, email: account.email, passwordHash: 'pending-hash' },
  });
  await user.update({ name: account.name, passwordHash: await bcrypt.hash(account.password, config.bcryptRounds), isActive: true });
  await user.setRoles([role]);
  return user;
}

async function main() {
  if (config.nodeEnv !== 'development' || sequelize.getDialect() !== 'sqlite') {
    throw new Error('As contas de demonstração só podem ser criadas em ambiente development com SQLite local.');
  }

  try {
    await sequelize.authenticate();
    const roles = await Role.findAll({ where: { code: accounts.map((account) => account.role) } });
    const roleByCode = new Map(roles.map((role) => [role.code, role]));
    if (roleByCode.size !== 2) throw new Error('Papéis ausentes. Execute primeiro npm run db:seed.');

    const student = await seedAccount(accounts[0], roleByCode.get('student'));
    const admin = await seedAccount(accounts[1], roleByCode.get('admin'));
    const lessons = courses.flatMap((course) => course.lessons);
    const sampleProgress = ['logica-decompor-problemas', 'logica-algoritmo', 'html-documento', 'html-semantica', 'css-seletores', 'javascript-variaveis'];

    for (const lesson of sampleProgress) {
      await Progress.findOrCreate({ where: { userId: student.id, lesson }, defaults: { userId: student.id, lesson } });
      await GamificationEvent.findOrCreate({ where: { userId: student.id, sourceKey: `lesson:${lesson}` }, defaults: { userId: student.id, sourceKey: `lesson:${lesson}`, eventType: 'lesson', points: 25 } });
    }

    const noteSlug = 'javascript-variaveis';
    const [note] = await LessonNote.findOrCreate({
      where: { userId: student.id, lessonSlug: noteSlug },
      defaults: { userId: student.id, lessonSlug: noteSlug, content: 'const protege a referência; let permite reatribuir a variável. Revisar o escopo antes de escolher.' },
    });
    if (!note.content) await note.update({ content: 'const protege a referência; let permite reatribuir a variável. Revisar o escopo antes de escolher.' });

    for (const [lessonSlug, isCorrect] of [['logica-decompor-problemas', true], ['html-documento', true], ['css-seletores', false]]) {
      const lesson = lessons.find((item) => item.slug === lessonSlug);
      if (!lesson?.exercise) continue;
      const selectedAnswer = isCorrect ? lesson.exercise.answerIndex : (lesson.exercise.answerIndex + 1) % lesson.exercise.options.length;
      await ExerciseAttempt.findOrCreate({
        where: { userId: student.id, lessonSlug, selectedAnswer },
        defaults: { userId: student.id, lessonSlug, selectedAnswer, isCorrect },
      });
      if (isCorrect) {
        await GamificationEvent.findOrCreate({ where: { userId: student.id, sourceKey: `exercise:${lessonSlug}` }, defaults: { userId: student.id, sourceKey: `exercise:${lessonSlug}`, eventType: 'exercise', points: 10 } });
      }
    }

    console.log('Dados acadêmicos de demonstração criados/atualizados no SQLite local.');
    for (const account of accounts) console.log(`${account.role}: ${account.email} · senha: ${account.password}`);
    console.log(`Progresso do aluno de demonstração: ${sampleProgress.length} aulas concluídas, 3 tentativas de exercícios.`);
    console.log(`Admin de demonstração: ${admin.email} (a área administrativa ainda não oferece CRUD).`);
  } finally {
    await sequelize.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
