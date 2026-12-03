const seedTime = () => new Date();

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = seedTime();
    const roles = [
      { code: 'student', name: 'Aluno' },
      { code: 'instructor', name: 'Instrutor' },
      { code: 'admin', name: 'Administrador' },
    ];
    const permissions = [
      { code: 'courses:read', description: 'Consultar cursos publicados' },
      { code: 'progress:read', description: 'Consultar o próprio progresso' },
      { code: 'progress:write', description: 'Registrar o próprio progresso' },
      { code: 'notes:read', description: 'Consultar anotações próprias' },
      { code: 'notes:write', description: 'Salvar anotações próprias' },
      { code: 'exercises:read', description: 'Consultar histórico de exercícios próprio' },
      { code: 'exercises:attempt', description: 'Responder exercícios publicados' },
      { code: 'content:manage', description: 'Gerenciar conteúdos educacionais' },
      { code: 'users:manage', description: 'Gerenciar usuários' },
      { code: 'admin:access', description: 'Acessar recursos administrativos' },
    ];

    await queryInterface.bulkInsert('roles', roles.map((row) => ({ ...row, created_at: now, updated_at: now })), { ignoreDuplicates: true });
    await queryInterface.bulkInsert('permissions', permissions.map((row) => ({ ...row, created_at: now, updated_at: now })), { ignoreDuplicates: true });

    const roleRows = await queryInterface.sequelize.query('SELECT id, code FROM roles', { type: Sequelize.QueryTypes.SELECT });
    const permissionRows = await queryInterface.sequelize.query('SELECT id, code FROM permissions', { type: Sequelize.QueryTypes.SELECT });
    const roleIds = Object.fromEntries(roleRows.map((role) => [role.code, role.id]));
    const permissionIds = Object.fromEntries(permissionRows.map((permission) => [permission.code, permission.id]));
    const grants = {
      student: ['courses:read', 'progress:read', 'progress:write', 'notes:read', 'notes:write', 'exercises:read', 'exercises:attempt'],
      instructor: ['courses:read', 'progress:read', 'progress:write', 'notes:read', 'notes:write', 'exercises:read', 'exercises:attempt', 'content:manage'],
      admin: permissions.map((permission) => permission.code),
    };

    const rolePermissions = Object.entries(grants).flatMap(([role, codes]) =>
      codes.map((code) => ({ role_id: roleIds[role], permission_id: permissionIds[code] })));
    await queryInterface.bulkInsert('role_permissions', rolePermissions, { ignoreDuplicates: true });

    const usersWithoutRoles = await queryInterface.sequelize.query(
      'SELECT users.id FROM users LEFT JOIN user_roles ON user_roles.user_id = users.id WHERE user_roles.user_id IS NULL',
      { type: Sequelize.QueryTypes.SELECT },
    );
    if (usersWithoutRoles.length) {
      await queryInterface.bulkInsert('user_roles', usersWithoutRoles.map((user) => ({ user_id: user.id, role_id: roleIds.student })), { ignoreDuplicates: true });
    }
  },

  async down(queryInterface) {
    const roleRows = await queryInterface.sequelize.query("SELECT id FROM roles WHERE code IN ('student', 'instructor', 'admin')");
    const roles = roleRows[0] || [];
    if (roles.length) {
      const roleIds = roles.map((role) => role.id);
      await queryInterface.bulkDelete('role_permissions', { role_id: roleIds });
      await queryInterface.bulkDelete('user_roles', { role_id: roleIds });
      await queryInterface.bulkDelete('roles', { id: roleIds });
    }
    const permissionCodes = ['courses:read', 'progress:read', 'progress:write', 'notes:read', 'notes:write', 'exercises:read', 'exercises:attempt', 'content:manage', 'users:manage', 'admin:access'];
    await queryInterface.bulkDelete('permissions', { code: permissionCodes });
  },
};
