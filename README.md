# DevAcademy

Plataforma de ensino de programação em português. A interface atual usa React 19, Vite, Tailwind CSS 4 e Lucide. A API continua em Node.js/Express com autenticação JWT, Sequelize e SQLite por padrão.

## Estado da plataforma

A interface React oferece página institucional, página Sobre o Projeto, login e cadastro, dashboard, catálogo de 12 cursos, página de curso, ambiente de aula, exercícios interativos, editor, histórico de tentativas, certificados e validação pública, 15 trilhas editoriais, seis formações curriculares, cinco guias de carreira, perfil, conquistas, projetos, comunidade, calendário e área administrativa protegida. O tema escuro/claro fica disponível na área autenticada; a busca global leva ao catálogo e filtra os cursos por texto, área e nível.

O catálogo tem conteúdo original para Lógica de Programação, HTML, CSS, JavaScript, Node.js, Express, Python, React, SQL, Git, APIs REST e Docker: 24 módulos, 48 aulas e 26 exercícios objetivos. Progresso, anotações, tentativas e eventos de XP são armazenados pela API no banco. Uma aula de JavaScript incorpora vídeo público do canal freeCodeCamp.org; as demais informam quando não há vídeo verificado. O catálogo ainda não alcançou a meta ampliada de mais de 50 cursos.

O XP é concedido uma vez por aula concluída e exercício correto, com eventos persistidos, nível, ofensiva, missões, conquistas derivadas e ranking. Avaliações formais, emissão de certificados, projetos publicados, comunidade e CRUD administrativo seguem pendentes. O editor Monaco salva o rascunho no navegador e não executa código. O calendário persiste a meta semanal, mas ainda não agenda aulas ou lembretes.

Consulte [ROADMAP.md](ROADMAP.md) para o detalhamento por fase.

## Requisitos

- Node.js 22 ou superior.
- npm.
- No PowerShell, use `npm.cmd` se a política de execução impedir o comando `npm`.

## Instalação e execução

Execute no diretório deste `package.json`. Se o terminal do VS Code estiver na pasta externa `C:\Users\Veloz Notes\Downloads\devacademy`, entre primeiro na subpasta que contém o app:

```powershell
cd .\devacademy
npm.cmd install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Configure `JWT_SECRET` no `.env` com pelo menos 32 bytes. Gere um valor aleatório com:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Prepare ou atualize o banco e inicie a interface e a API juntas:

```powershell
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run dev
```

A interface fica em <http://localhost:5173>. A API usa a porta 3000 por padrão. O comando `dev` compila a interface e inicia o servidor de API e o preview juntos; a porta 5173 encaminha chamadas `/api` para a API correta. Se uma API antiga já estiver ativa na porta 3000, ela é preservada e a versão atual inicia em 3001. O front-end é recompilado ao iniciar; alterações no front-end ou na API durante a sessão exigem reiniciar `npm run dev`. Se a porta 5173 já estiver ocupada, encerre o processo que a utiliza antes de iniciar.

Para compilar e servir a interface pelo Express:

```powershell
npm.cmd run build
npm.cmd start
```

Nesse modo, abra <http://localhost:3000>. Se existir um banco `academy.db` de uma versão anterior, as migrations acrescentam as tabelas necessárias sem apagar contas ou progresso existentes.

## Conta e demonstração

Crie uma conta comum em <http://localhost:5173/cadastro> (ou na rota `/api/register`). Para gerar contas acadêmicas locais com progresso real no SQLite, depois de migrations e seeders, execute:

```powershell
npm.cmd run db:seed:demo
```

O comando só funciona com `NODE_ENV=development` e SQLite. Ele é idempotente e não deve ser usado em produção.

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Aluno | `demo.aluno@devacademy.local` | `Aprender!2026` |
| Administrador | `demo.admin@devacademy.local` | `Administrar!2026` |

A conta de demonstração agora se chama João e preserva o ID, as seis aulas concluídas, três tentativas e anotações existentes; recebe também 170 XP em oito eventos idempotentes. Ela não recebe certificado fictício. A conta admin entra na área protegida, que ainda não possui CRUD.

## Páginas

| Rota | Acesso | Estado |
| --- | --- | --- |
| `/` | Público | Página institucional |
| `/sobre` | Público | Arquitetura, metodologia, contagem real e limites acadêmicos |
| `/login`, `/cadastro` | Público | Autenticação ligada à API |
| `/dashboard`, `/perfil` | Autenticado | Dados da conta, progresso e atualização de perfil |
| `/cursos`, `/cursos/:slug` | Autenticado | Catálogo e currículo carregados pela API |
| `/aula/:curso/:aula` | Autenticado | Conteúdo, progresso, notas, exercícios e navegação |
| `/exercicios`, `/avaliacoes`, `/avaliacoes/:id/resultado` | Autenticado | Exercícios e tentativas reais; avaliações formais pendentes |
| `/editor` | Autenticado | Editor Monaco local, sem execução de código |
| `/certificados`, `/validar`, `/validar/:codigo` | Misto | Lista e consulta no banco; emissão ainda pendente |
| `/trilhas`, `/conquistas`, `/projetos` | Autenticado | Trilhas editoriais, indicadores reais e propostas de prática |
| `/formacoes`, `/carreiras` | Autenticado | Sequências curriculares e guias de papéis profissionais relacionados aos cursos existentes |
| `/comunidade`, `/admin` | Autenticado | Comunidade e administração aguardam serviços |
| `/calendario` | Autenticado | Plano semanal de horas/dias persistido pela API; tarefas e lembretes pendentes |

## API

- Swagger UI: <http://localhost:3000/api/docs>
- OpenAPI JSON: <http://localhost:3000/api/openapi.json>
- Saúde da API e banco: <http://localhost:3000/api/health>

Rotas principais: `POST /api/register`, `POST /api/login`, `GET /api/courses`, `GET /api/courses/:slug`, `GET/POST /api/progress`, `GET/PATCH /api/profile`, `GET/PUT /api/notes/:lessonSlug`, `GET/PUT /api/study-plan`, `GET /api/certificates`, `GET /api/certificates/verify/:code`, `GET /api/exercises/history` e `POST /api/exercises/:lessonSlug/attempt`. Rotas privadas exigem `Authorization: Bearer <token>`.

## Banco e configuração

O SQLite é armazenado em `academy.db`. A configuração e as credenciais permanecem em `.env`, fora do código versionado. Para PostgreSQL, defina `DB_DIALECT=postgres` e configure `DATABASE_URL` ou os campos `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD`.

| Variável | Padrão | Uso |
| --- | --- | --- |
| `NODE_ENV` | `development` | Ambiente da aplicação |
| `PORT` | `3000` | Porta da API Express |
| `JWT_SECRET` | Obrigatória | Chave JWT, mínimo de 32 bytes |
| `JWT_EXPIRES_IN` | `8h` | Validade do token |
| `BCRYPT_ROUNDS` | `12` | Custo do hash de senha |
| `DB_DIALECT` | `sqlite` | `sqlite` ou `postgres` |
| `DB_STORAGE` | `academy.db` | Arquivo SQLite |
| `DATABASE_URL` | — | URL PostgreSQL opcional |
| `CORS_ORIGINS` | vazio | Origens adicionais permitidas pela API |

## Qualidade

```powershell
npm.cmd test
npm.cmd run build
```

Os testes usam SQLite em memória. O build gera a aplicação em `dist/`, servido pelo Express quando compilado.
