# Relatório operacional — DevAcademy

**Projeto:** DevAcademy — Plataforma EaD de Programação  
**Instituição:** FATEC Taubaté  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Turma:** 1º ADS-AMS  
**Repositório:** https://github.com/Endrigo413/devacademy

## 1. Introdução

Este relatório descreve a operação e os limites observados na versão acadêmica do DevAcademy. O sistema oferece catálogo de cursos, autenticação, acompanhamento de aulas e exercícios em uma aplicação web integrada a uma API e banco relacional.

## 2. Objetivos

**Geral:** disponibilizar um ambiente web de apoio ao estudo de programação com conteúdo organizado e progresso associado à conta.

**Específicos:** apresentar cursos e aulas progressivas; autenticar alunos; persistir progresso, anotações, tentativas, plano semanal e eventos de XP; disponibilizar consulta pública de certificados registrados; documentar instalação e operação reproduzíveis.

## 3. Descrição e funcionalidades

A interface responsiva oferece página institucional, autenticação, dashboard, catálogo e detalhes de curso, ambiente de aula com conteúdo e exemplos, exercícios objetivos, editor Monaco com rascunho local, perfil, trilhas editoriais, calendário de meta semanal, certificados/validação, projetos, comunidade e área administrativa protegida. A gamificação persiste XP, níveis, ofensiva, missões, conquistas derivadas e ranking. Uma aula de JavaScript incorpora vídeo público; aulas sem fonte identificada indicam indisponibilidade.

O catálogo observado contém 12 cursos, 24 módulos, 48 aulas, 26 exercícios objetivos e 15 trilhas editoriais. Os números são do conteúdo atualmente cadastrado em `src/data/catalog.js` e não representam currículo completo de graduação.

## 4. Tecnologias

React 19, Vite 7, Tailwind CSS 4, React Router, Lucide, Monaco Editor, Node.js, Express, Sequelize, SQLite por padrão (PostgreSQL configurável), JWT, bcryptjs, Helmet, Jest e Supertest.

## 5. Arquitetura

```mermaid
flowchart LR
  U[Aluno ou administrador] --> W[React + Vite]
  W -->|HTTP /api, JWT| A[Express API]
  A --> S[Serviços e regras]
  S --> M[Sequelize]
  M --> D[(SQLite local / PostgreSQL configurável)]
  C[Catálogo editorial JS] --> A
```

A aplicação é organizada em `src/frontend` (páginas e componentes), `src/routes`, `src/controllers`, `src/services`, `src/models`, `src/database` (conexão, migrations e seeders) e `src/data` (catálogo).

## 6. Banco de dados

```mermaid
erDiagram
  USER ||--o{ PROGRESS : conclui
  USER ||--o{ LESSON_NOTE : anota
  USER ||--o{ EXERCISE_ATTEMPT : responde
  USER ||--o{ CERTIFICATE : recebe
  USER ||--o| STUDY_PLAN : define
  USER ||--o{ GAMIFICATION_EVENT : pontua
  USER }o--o{ ROLE : possui
  ROLE }o--o{ PERMISSION : autoriza
```

As tabelas registram usuários, papéis/permissões, progresso, notas, certificados, tentativas, plano semanal e eventos de gamificação. Migrations versionam as alterações. O SQLite de desenvolvimento é arquivo local e não deve ser publicado.

## 7. Requisitos

**Funcionais implementados:** cadastro/login; catálogo; conclusão persistente de aula; notas; exercício objetivo e histórico; atualização de perfil; plano semanal; gamificação por eventos; consulta e verificação de certificados existentes; proteção por autenticação/papel.

**Não funcionais:** interface responsiva; API REST; senha com hash bcrypt; JWT; validação de entradas; Helmet; CORS configurável; migrations; documentação OpenAPI; testes automatizados.

## 8. Instalação e execução

Requisitos: Node.js 22+ e npm. No Windows, execute `instalar.bat` e depois `iniciar.bat`; os scripts não encerram processos de terceiros. Manual alternativo:

```powershell
npm.cmd ci
Copy-Item .env.example .env # somente se .env ainda não existir
# Preencha JWT_SECRET com pelo menos 32 bytes aleatórios
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run db:seed:demo
npm.cmd run dev
```

A interface é servida em `http://localhost:5173`; a API em `http://localhost:3000`. Para build: `npm.cmd run build`. Não compartilhe `.env` nem `academy.db`.

## 9. Manual do aluno

Acesse `/cadastro` para criar conta ou `/login` para entrar. No dashboard, escolha um curso, abra uma aula, estude o conteúdo, faça o exercício associado, salve anotações e conclua a aula. O progresso e as tentativas ficam vinculados à conta. Perfil permite editar nome/e-mail. Editor salva rascunho local e não executa código. Certificados são apenas consultáveis quando já existe registro.

## 10. Manual do administrador

Entre com a conta demo administrativa e acesse `/admin`. A área é protegida pelo papel de administrador, mas o CRUD de cursos/usuários ainda não foi implementado; o painel não deve ser usado como ferramenta de gestão de conteúdo concluída.

## 11. Contas de demonstração

Criar apenas em ambiente local `development` com SQLite, depois de migrations e seeders:

```powershell
npm.cmd run db:seed:demo
```

Aluno: João — `demo.aluno@devacademy.local` / `Aprender!2026`. Administrador: `demo.admin@devacademy.local` / `Administrar!2026`. O seeder é idempotente e rejeita outros ambientes/dialetos.

## 12. Segurança

Senhas são armazenadas por hash. Endpoints privados exigem JWT e permissões; rotas administrativas verificam papel. Helmet, CORS e limites de autenticação estão configurados. `.env`, bancos SQLite, `node_modules` e `dist` devem permanecer fora do Git. Contas demo são exclusivamente locais. Não há sandbox para execução arbitrária de código.

## 13. Testes e resultados

Resultado medido nesta entrega: `npm.cmd test -- --runInBand` — **9 testes passaram**, cobrindo migrations, autenticação/autorização, catálogo, notas, perfil, exercícios, plano semanal, XP idempotente e OpenAPI. `npm.cmd run build` — **concluído**, build Vite gerado. Smoke HTTP anterior verificou health/login/gamificação e rotas SPA. `npm audit` não retornou relatório: o registry npm falhou por conectividade; portanto a situação de advisories não foi confirmada. A captura visual automatizada também não esteve disponível neste ambiente.

## 14. Limitações e melhorias futuras

Avaliações formais e emissão de certificados PDF não existem; editor não executa código; não há sandbox, fórum persistente, publicação funcional de projetos ou CRUD administrativo. Trilhas e formações são editoriais. Calendário persiste metas, não compromissos ou lembretes. Há apenas uma videoaula vinculada. O catálogo ainda precisa de expansão e revisão pedagógica. Recomenda-se executar `npm audit` em rede, ampliar testes de interface/acessibilidade, avaliar a responsividade manualmente e completar as funções pendentes.

## 15. Conclusão

O DevAcademy é executável localmente, possui integração funcional entre interface, API e banco e documenta explicitamente os limites que ainda não foram implementados. A publicação deve ser conferida no remoto e os scripts de instalação testados em ambiente Windows independente antes da avaliação final.
