process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'devacademy-test-secret-at-least-32-bytes';
process.env.DB_DIALECT = 'sqlite';
process.env.DB_STORAGE = ':memory:';
process.env.BCRYPT_ROUNDS = '4';
process.env.CORS_ORIGINS = 'http://localhost:5173';
