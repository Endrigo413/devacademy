const tableNames = async (queryInterface, transaction) => {
  const names = await queryInterface.showAllTables({ transaction });
  return names.map((item) => (typeof item === 'string' ? item : item.tableName || item.name).toLowerCase());
};

const hasColumn = async (queryInterface, tableName, columnName, transaction) => {
  const columns = await queryInterface.describeTable(tableName, { transaction });
  return Object.keys(columns).some((column) => column.toLowerCase() === columnName.toLowerCase());
};

async function ensureProgressForeignKey(queryInterface, Sequelize, transaction) {
  const rows = await queryInterface.sequelize.query('PRAGMA foreign_key_list("progress")', {
    type: Sequelize.QueryTypes.SELECT,
    transaction,
  });
  const alreadyLinked = rows.some((row) => row.table === 'users' && row.from === 'user_id' && row.to === 'id');
  if (alreadyLinked) return;

  const columns = await queryInterface.describeTable('progress', { transaction });
  if (!columns.user_id || !columns.lesson) {
    throw new Error('A tabela progress existente não contém user_id e lesson; migration interrompida sem remover dados.');
  }

  await queryInterface.createTable('progress__next', {
    user_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: { model: 'users', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    lesson: { type: Sequelize.STRING(120), allowNull: false, primaryKey: true },
  }, { transaction });
  await queryInterface.sequelize.query(
    'INSERT INTO "progress__next" ("user_id", "lesson") SELECT "user_id", "lesson" FROM "progress"',
    { transaction },
  );
  await queryInterface.dropTable('progress', { transaction });
  await queryInterface.renameTable('progress__next', 'progress', { transaction });
}

async function ensureUsers(queryInterface, Sequelize, existingTables, transaction) {
  if (!existingTables.includes('users')) {
    await queryInterface.createTable('users', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      name: { type: Sequelize.STRING(120), allowNull: false },
      email: { type: Sequelize.STRING(254), allowNull: false, unique: true },
      password: { type: Sequelize.STRING(100), allowNull: false },
      is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    }, { transaction });
    return;
  }

  if (!await hasColumn(queryInterface, 'users', 'is_active', transaction)) {
    await queryInterface.addColumn('users', 'is_active', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    }, { transaction });
  }
  if (!await hasColumn(queryInterface, 'users', 'created_at', transaction)) {
    await queryInterface.addColumn('users', 'created_at', { type: Sequelize.DATE, allowNull: true }, { transaction });
  }
  if (!await hasColumn(queryInterface, 'users', 'updated_at', transaction)) {
    await queryInterface.addColumn('users', 'updated_at', { type: Sequelize.DATE, allowNull: true }, { transaction });
  }
}

async function ensureProgress(queryInterface, Sequelize, existingTables, transaction) {
  if (!existingTables.includes('progress')) {
    await queryInterface.createTable('progress', {
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      lesson: { type: Sequelize.STRING(120), allowNull: false, primaryKey: true },
    }, { transaction });
    return;
  }

  if (queryInterface.sequelize.getDialect() === 'sqlite') {
    await ensureProgressForeignKey(queryInterface, Sequelize, transaction);
    return;
  }

  await queryInterface.addConstraint('progress', {
    fields: ['user_id'],
    type: 'foreign key',
    name: 'fk_progress_user',
    references: { table: 'users', field: 'id' },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
    transaction,
  });
}

async function createRbacTables(queryInterface, Sequelize, transaction) {
  const existing = (await tableNames(queryInterface, transaction));
  if (!existing.includes('roles')) {
    await queryInterface.createTable('roles', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      code: { type: Sequelize.STRING(40), allowNull: false, unique: true },
      name: { type: Sequelize.STRING(80), allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    }, { transaction });
  }
  if (!existing.includes('permissions')) {
    await queryInterface.createTable('permissions', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      code: { type: Sequelize.STRING(80), allowNull: false, unique: true },
      description: { type: Sequelize.STRING(200), allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    }, { transaction });
  }
  if (!existing.includes('user_roles')) {
    await queryInterface.createTable('user_roles', {
      user_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      role_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: { model: 'roles', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
    }, { transaction });
  }
  if (!existing.includes('role_permissions')) {
    await queryInterface.createTable('role_permissions', {
      role_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: { model: 'roles', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      permission_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: { model: 'permissions', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
    }, { transaction });
  }
}

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      const existingTables = await tableNames(queryInterface, transaction);
      await ensureUsers(queryInterface, Sequelize, existingTables, transaction);
      const refreshedTables = await tableNames(queryInterface, transaction);
      await ensureProgress(queryInterface, Sequelize, refreshedTables, transaction);
      await createRbacTables(queryInterface, Sequelize, transaction);
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      const existingTables = await tableNames(queryInterface, transaction);
      if (existingTables.includes('progress')) {
        const columns = await queryInterface.describeTable('progress', { transaction });
        if (columns.user_id && columns.lesson && queryInterface.sequelize.getDialect() === 'sqlite') {
          await queryInterface.createTable('progress__legacy', {
            user_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
            lesson: { type: Sequelize.STRING(120), allowNull: false, primaryKey: true },
          }, { transaction });
          await queryInterface.sequelize.query(
            'INSERT INTO "progress__legacy" ("user_id", "lesson") SELECT "user_id", "lesson" FROM "progress"',
            { transaction },
          );
          await queryInterface.dropTable('progress', { transaction });
          await queryInterface.renameTable('progress__legacy', 'progress', { transaction });
        }
      }

      for (const table of ['role_permissions', 'user_roles', 'permissions', 'roles']) {
        if (existingTables.includes(table)) await queryInterface.dropTable(table, { transaction });
      }
      // User and progress rows are intentionally retained on rollback.
    });
  },
};
