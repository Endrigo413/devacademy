module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'DevAcademy API',
    version: '2.0.0',
    description: 'API REST do DevAcademy para autenticação, catálogo, progresso, perfil, anotações, exercícios e certificados.',
  },
  servers: [{ url: '/' }],
  tags: [
    { name: 'Health' },
    { name: 'Cursos' },
    { name: 'Autenticação' },
    { name: 'Progresso' },
    { name: 'Conta' },
    { name: 'Aprendizagem' },
    { name: 'Gamification' },
  ],
  paths: {
    '/api/health': {
      get: {
        tags: ['Health'], summary: 'Verifica a API e o banco de dados',
        responses: { 200: { description: 'Serviço e banco disponíveis' }, 500: { description: 'Serviço indisponível' } },
      },
    },
    '/api/courses': {
      get: {
        tags: ['Cursos'], summary: 'Lista o catálogo de cursos',
        responses: { 200: { description: 'Catálogo atual' } },
      },
    },
    '/api/courses/{slug}': {
      get: {
        tags: ['Cursos'], summary: 'Consulta um curso e suas aulas',
        parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Curso encontrado' }, 404: { description: 'Curso não encontrado' } },
      },
    },
    '/api/register': {
      post: {
        tags: ['Autenticação'], summary: 'Cria uma conta de aluno',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } } },
        responses: {
          201: { description: 'Conta criada' },
          400: { description: 'Dados inválidos' },
          409: { description: 'E-mail já cadastrado' },
          429: { description: 'Limite de tentativas atingido' },
        },
      },
    },
    '/api/login': {
      post: {
        tags: ['Autenticação'], summary: 'Autentica e emite um JWT',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } } },
        responses: {
          200: { description: 'Token emitido', content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginResponse' } } } },
          400: { description: 'Dados inválidos' },
          401: { description: 'Credenciais inválidas' },
          429: { description: 'Limite de tentativas atingido' },
        },
      },
    },
    '/api/progress': {
      get: {
        tags: ['Progresso'], summary: 'Lista aulas concluídas pelo aluno autenticado', security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Lista de identificadores de aulas' }, 401: { description: 'Não autenticado' }, 403: { description: 'Sem permissão' } },
      },
      post: {
        tags: ['Progresso'], summary: 'Marca uma aula como concluída', security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/CompleteLessonRequest' } } } },
        responses: { 200: { description: 'Progresso salvo' }, 400: { description: 'Aula inválida' }, 401: { description: 'Não autenticado' }, 403: { description: 'Sem permissão' } },
      },
    },
    '/api/profile': {
      get: {
        tags: ['Conta'], summary: 'Consulta o perfil autenticado', security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Perfil do aluno' }, 401: { description: 'Não autenticado' } },
      },
      patch: {
        tags: ['Conta'], summary: 'Atualiza nome ou e-mail do aluno', security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProfileUpdateRequest' } } } },
        responses: { 200: { description: 'Perfil atualizado' }, 400: { description: 'Dados inválidos' }, 409: { description: 'E-mail em uso' } },
      },
    },
    '/api/notes/{lessonSlug}': {
      get: {
        tags: ['Aprendizagem'], summary: 'Consulta anotação privada de uma aula', security: [{ bearerAuth: [] }],
        parameters: [{ name: 'lessonSlug', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Conteúdo e data da anotação' }, 404: { description: 'Aula não encontrada' } },
      },
      put: {
        tags: ['Aprendizagem'], summary: 'Salva anotação privada de uma aula', security: [{ bearerAuth: [] }],
        parameters: [{ name: 'lessonSlug', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/NoteRequest' } } } },
        responses: { 200: { description: 'Anotação salva' }, 400: { description: 'Anotação inválida' }, 404: { description: 'Aula não encontrada' } },
      },
    },
    '/api/study-plan': {
      get: {
        tags: ['Conta'], summary: 'Consulta o plano semanal do aluno', security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Meta semanal persistida' }, 401: { description: 'Não autenticado' } },
      },
      put: {
        tags: ['Conta'], summary: 'Salva horas por sessão e dias disponíveis', security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/StudyPlanRequest' } } } },
        responses: { 200: { description: 'Plano atualizado' }, 400: { description: 'Horas ou dias inválidos' } },
      },
    },
    '/api/exercises/history': {
      get: {
        tags: ['Aprendizagem'], summary: 'Lista tentativas recentes do aluno', security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Histórico de até cem tentativas' } },
      },
    },
    '/api/exercises/{lessonSlug}/attempt': {
      post: {
        tags: ['Aprendizagem'], summary: 'Registra uma resposta de exercício', security: [{ bearerAuth: [] }],
        parameters: [{ name: 'lessonSlug', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ExerciseAttemptRequest' } } } },
        responses: { 201: { description: 'Tentativa avaliada e persistida' }, 400: { description: 'Alternativa inválida' }, 404: { description: 'Exercício não encontrado' } },
      },
    },
    '/api/gamification': {
      get: {
        tags: ['Gamification'], summary: 'Consulta XP, nível, ofensiva, missões e conquistas', security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Resumo de gamificação do aluno' }, 401: { description: 'Não autenticado' } },
      },
    },
    '/api/gamification/ranking': {
      get: {
        tags: ['Gamification'], summary: 'Lista estudantes por XP', security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Ranking autenticado dos dez primeiros estudantes' }, 401: { description: 'Não autenticado' } },
      },
    },
    '/api/certificates': {
      get: {
        tags: ['Conta'], summary: 'Lista certificados do aluno', security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Certificados registrados' } },
      },
    },
    '/api/certificates/verify/{code}': {
      get: {
        tags: ['Conta'], summary: 'Verifica publicamente um certificado',
        parameters: [{ name: 'code', in: 'path', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Certificado autêntico' }, 404: { description: 'Código não encontrado' } },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
    schemas: {
      RegisterRequest: {
        type: 'object', required: ['name', 'email', 'password'],
        properties: {
          name: { type: 'string', minLength: 2, maxLength: 120 },
          email: { type: 'string', format: 'email', maxLength: 254 },
          password: { type: 'string', minLength: 8, description: 'Máximo de 72 bytes em UTF-8.' },
        },
      },
      LoginRequest: {
        type: 'object', required: ['email', 'password'],
        properties: { email: { type: 'string', format: 'email' }, password: { type: 'string' } },
      },
      LoginResponse: {
        type: 'object', required: ['token', 'name'],
        properties: { token: { type: 'string' }, name: { type: 'string' } },
      },
      CompleteLessonRequest: {
        type: 'object', required: ['lesson'],
        properties: { lesson: { type: 'string', example: 'js-0' } },
      },
      ProfileUpdateRequest: {
        type: 'object', minProperties: 1,
        properties: {
          name: { type: 'string', minLength: 2, maxLength: 120 },
          email: { type: 'string', format: 'email', maxLength: 254 },
        },
      },
      NoteRequest: {
        type: 'object', required: ['content'],
        properties: { content: { type: 'string', maxLength: 10000 } },
      },
      ExerciseAttemptRequest: {
        type: 'object', required: ['selectedAnswer'],
        properties: { selectedAnswer: { type: 'integer', minimum: 0 } },
      },
      StudyPlanRequest: {
        type: 'object', required: ['hours', 'days'],
        properties: { hours: { type: 'number', minimum: 0.5, maximum: 8 }, days: { type: 'array', items: { type: 'string', enum: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'] }, uniqueItems: true } },
      },
    },
  },
};
