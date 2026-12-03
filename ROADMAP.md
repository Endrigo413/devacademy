# DevAcademy — Roadmap de produto e arquitetura

## Objetivo

Entregar uma plataforma EAD de programação em português com conteúdos originais, progresso persistente e estados honestos para recursos que dependem de novos serviços. A aplicação mantém Express, JWT, Sequelize e as contas e o progresso já existentes.

## Arquitetura atual

- **Interface:** React 19, Vite, Tailwind CSS 4, React Router e Lucide; páginas são carregadas sob demanda, Monaco fica separado e o tema pode alternar entre escuro e claro na área autenticada.
- **API:** Node.js, Express, controllers, rotas, middlewares, autenticação JWT e permissões.
- **Persistência:** Sequelize, SQLite por padrão e migrations compatíveis com o schema legado; PostgreSQL configurável.
- **Segurança e contrato:** bcrypt, dotenv, Helmet, CORS configurável, rate limiting e OpenAPI/Swagger.
- **Conteúdo:** catálogo autoral em `src/data/catalog.js`; 12 cursos, 24 módulos, 48 aulas e 26 exercícios. Uma aula incorpora vídeo público verificado; as demais avisam quando não há fonte confirmada. Progresso, anotações, respostas e XP persistem no banco.
- **Demonstração acadêmica:** `npm run db:seed:demo` cria contas locais idempotentes, com dados persistidos, somente em `development` + SQLite.
- **Execução local:** `npm run dev` compila a interface e inicia API e preview; se uma API antiga ocupar a porta configurada, a versão atual sobe em outra porta e o preview encaminha chamadas para ela. Reinicie o comando para recompilar alterações de front-end.

## Fases e estado

| Fase | Entrega | Estado |
| --- | --- | --- |
| 1 | API modular, configuração, banco, migrations, autorização, Swagger e testes de base | Concluída |
| 2 | Interface React/Vite responsiva, identidade visual, rotas públicas/privadas, login/cadastro, dashboard, catálogo, busca e página Sobre | Parcial: teste visual automatizado e ajustes de acessibilidade pendentes |
| 3 | Currículos, módulos, aulas, ambiente de estudo, progresso e anotações persistentes | Parcial: 12 cursos, 24 módulos, 48 aulas e 1 vídeo público incorporado; currículos profundos ainda pendentes |
| 4 | Exercícios objetivos persistidos, histórico/resultados e editor Monaco | Parcial: provas formais e execução segura de código pendentes |
| 5 | Trilhas editoriais, consulta de certificados e verificação pública | Parcial: 15 sequências com progresso por aulas; desbloqueios, credenciais de formação, regras de conclusão e emissão pendentes |
| 6 | Painel administrativo e gestão de conteúdo | Parcial: rota protegida e estado de acesso; operações administrativas pendentes |
| 7 | Projetos, XP, conquistas e ranking | Parcial: XP, nível, ofensiva, missões e conquistas derivadas persistem; submissões de projetos pendentes |
| 8 | Calendário de estudos e comunidade | Parcial: 15 trilhas, seis formações, cinco guias de carreira e meta semanal persistida; agenda de atividades, comunidade e moderação pendentes |
| 9 | Assistente de estudos via integração opcional com IA | Planejada |
| 10 | Revisão de segurança, testes, desempenho, acessibilidade e preparação para deploy | Em andamento |

## Funcionalidades operacionais

- Catálogo com Lógica de Programação, HTML, CSS, JavaScript, Node.js, Express, Python, React, SQL, Git, APIs REST e Docker; cada curso tem quatro aulas distribuídas em dois módulos.
- Teoria e exemplos de código em cada aula, progresso salvo no banco, notas pessoais e submissão de questões objetivas quando disponíveis.
- Perfil consultado e atualizado pela API. Histórico de tentativas e consulta pública de certificados usam registros reais do banco.
- Gamificação idempotente persistida: 25 XP por aula e 10 XP por exercício correto distinto, nível, ofensiva, metas e ranking autenticado.
- Login/cadastro ligados ao backend existente; páginas de aluno protegidas por sessão JWT.
- Contas de demonstração separadas para aluno e administrador, limitadas pelo script ao ambiente local de desenvolvimento com SQLite; a conta de aluno tem progresso, nota e tentativas reais no banco.
- Tema claro/escuro com preferência salva no navegador, busca global para o catálogo e página pública Sobre o Projeto com arquitetura e limitações reais.
- O editor permite escrever e manter rascunho em `localStorage`, mas não executa o código. A meta semanal de horas/dias fica no banco vinculada à conta; tarefas e lembretes ainda não existem.

## Pendências conhecidas

- O pedido ampliado de mais de 50 cursos e 12 currículos com 5–8 módulos e 3–6 aulas por módulo ainda não foi concluído: o catálogo atual tem 12 cursos com 2 módulos e 4 aulas cada.
- Conteúdo de exercício ainda não cobre todas as aulas; as 26 questões existentes são objetivas. Não há prova formal, simulados, cronômetro ou análise de erros.
- Só uma aula tem vídeo incorporado; ampliar a curadoria e validar disponibilidade e autorização antes de publicar novas incorporações.
- Certificados podem ser consultados se já houver registro, mas a plataforma não define aprovação nem emite PDF/código automaticamente.
- Há 15 trilhas editoriais com progresso agregado, sem bloqueios, matrículas ou certificação. Comunidade e publicação de projetos não têm backend funcional.
- A rota administrativa não oferece CRUD; o cadastro público cria apenas alunos.
- O planejamento ainda não agenda aulas ou lembretes e o rascunho do editor fica no navegador; flashcards, laboratórios, entrevistas e central de notificações continuam pendentes.
- Não existe sandbox para executar código de forma isolada, recuperação de senha ou verificação de e-mail.

## Critérios de conclusão

Uma fase só será concluída quando os fluxos previstos estiverem implementados e verificados, persistência e autorização forem cobertas, documentação refletir o produto e testes relevantes passarem. Estados de demonstração devem permanecer claramente identificados.

## Registro das fases anteriores

- A Fase 1 preservou `GET /api/courses`, `POST /api/register`, `POST /api/login`, `GET /api/progress` e `POST /api/progress` e acrescentou compatibilidade para o catálogo novo.
- As migrations de apoio adicionam anotações, certificados e tentativas sem remover contas ou progresso preexistentes.
- A migration `202612030004-create-gamification-events` adiciona XP persistente; o seeder renomeia o aluno para João sem recriar conta ou alterar ID e progresso.
- O comando de desenvolvimento não encerra uma API antiga detectada. Use <http://localhost:5173> para a interface React em desenvolvimento e <http://localhost:3000> para a interface compilada quando a API estiver nessa porta.
