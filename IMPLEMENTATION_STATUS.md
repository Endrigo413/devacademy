# DevAcademy 3.0 - Status de implementação

Atualizado em 2 de dezembro de 2026. Este arquivo registra o que está funcionando neste checkout e o que ainda precisa de implementação para o escopo ampliado de apresentação acadêmica.

## Implementado e verificado

- Aplicação React 19 + Vite, Tailwind CSS 4, React Router, Lucide e Monaco sob demanda; identidade visual própria, layouts responsivos e divisão de código por páginas.
- Página institucional e página pública `/sobre`; login/cadastro ligados à API; rotas privadas protegidas por sessão JWT.
- Alternância de tema escuro/claro persistida no navegador; busca global que abre o catálogo; filtros de texto, área e nível.
- 12 cursos cadastrados: Lógica de Programação, HTML5, CSS3, JavaScript, Node.js, Express, Python, React, SQL, Git/GitHub, APIs REST e Docker.
- Contagem real do catálogo atual: **24 módulos, 48 aulas e 26 exercícios objetivos**. Cada curso tem 2 módulos e 4 aulas; o currículo está muito abaixo da meta ampliada de 5–8 módulos por curso e centenas de aulas.
- Página de curso e ambiente de estudo com teoria, exemplos, indicador de progresso, lista de aulas, anterior/próxima, conclusão, caderno de notas e exercícios vinculados.
- Progresso, notas e tentativas de exercícios persistem no SQLite via API. O gabarito não vai no catálogo público; a API avalia a resposta e grava o histórico.
- Editor Monaco funcional para editar, restaurar e salvar rascunhos no navegador. Ele não executa código e não envia código arbitrário à API.
- Página de certificados e consulta pública ligadas à tabela real. Não há emissão automática nem PDF porque não existem critérios de conclusão e aprovação publicados.
- Quinze sequências de aprendizagem com etapas ligadas aos cursos e progresso agregado calculado pelas aulas concluídas; seis formações curriculares, cinco guias de carreira, quatro propostas de projeto, perfil atualizável e estados explícitos para recursos indisponíveis.
- Plano semanal de estudos persistido por conta (horas por sessão e dias escolhidos), com validação de API e migration própria; agendamento de aulas, tarefas e lembretes ainda pendentes.
- Gamificação persistente idempotente: 25 XP por aula, 10 XP por exercício correto distinto, níveis, ofensiva, missões, conquistas e ranking. João inicia com 170 XP em oito eventos.
- Player responsivo com uma videoaula pública identificada da freeCodeCamp.org em JavaScript; as demais aulas indicam quando vídeos não estão disponíveis.
- Painel `/admin` protegido por papel. A conta de demonstração de administrador entra na área, que informa claramente que o CRUD ainda não foi construído.
- Script `npm run db:seed:demo`, idempotente, restrito a `NODE_ENV=development` e SQLite. Cria uma conta aluno com seis aulas concluídas, uma anotação e três tentativas, além de uma conta admin.
- Migrations de notas, certificados e tentativas; documentação OpenAPI dos endpoints; README e roadmap atualizados.

## Contas locais de demonstração

Execute `npm.cmd run db:migrate`, `npm.cmd run db:seed` e `npm.cmd run db:seed:demo` antes de usar estas credenciais. O script rejeita ambientes diferentes de `development` + SQLite.

| Papel | E-mail | Senha | Dados iniciais |
| --- | --- | --- | --- |
| Aluno João (ID 1 preservado) | `demo.aluno@devacademy.local` | `Aprender!2026` | 6 aulas, 3 tentativas, anotação e 170 XP |
| Administrador | `demo.admin@devacademy.local` | `Administrar!2026` | papel admin; ferramentas CRUD ainda pendentes |

A conta de aluno não recebe certificado fictício. A conta admin não libera operações que ainda não existem.

## Verificações executadas

- `npm.cmd test -- --runInBand`: **9 testes passaram** (autenticação, autorização, migrations, catálogo, notas, perfil, exercícios, plano semanal e XP idempotente).
- `npm.cmd run dev`: build final concluído e API + preview iniciados; nenhuma advertência de tamanho de chunk no build final.
- Smoke HTTP final antes do fluxo de calendário: as 24 rotas responderam 200 e os 10 assets compilados também responderam 200; `/api/health` confirmou banco conectado e API v2; o catálogo retornou 12 cursos, 24 módulos, 48 aulas e 26 exercícios; login demo, perfil, seis aulas de progresso e três tentativas responderam corretamente. O plano semanal também passou no teste HTTP automatizado com SQLite em memória.
- As ferramentas de automação do desktop não conectaram neste ambiente. O site foi aberto por URL local e validado por HTTP; não foi possível capturar screenshot, inspecionar console do navegador ou executar uma verificação visual automatizada em viewport móvel.

## Parcial ou pendente

- Ampliar para mais de 50 cursos e completar ao menos 12 currículos com 5–8 módulos, 3–6 aulas por módulo, explicações extensas, exercícios por aula, avaliações modulares e projetos finais.
- Verificar e cadastrar mais videoaulas públicas, mantendo o aviso de indisponibilidade para aulas sem fonte confirmada.
- Criar provas, simulados, cronômetro, questão aleatória, correção e análise de desempenho; hoje há somente exercícios objetivos por aula.
- Criar regras verificáveis de conclusão, emissão PDF/QR de certificados e progresso agregado de trilhas.
- Ampliar XP para projetos e avaliações, incluir histórico consultável e regras configuráveis de níveis e conquistas.
- Implementar mapas de trilha com desbloqueio; tornar as trilhas, formações e carreiras dinâmicas por objetivos e pré-requisitos.
- Implementar laboratórios guiados/validáveis, desafios de código com sandbox isolado e portfólio com submissões GitHub/demo.
- Implementar CRUD administrativo no back-end e no painel, incluindo usuários, cursos, conteúdo, vídeos, avaliações e moderação.
- Expandir o plano semanal em agenda de aulas/tarefas e lembretes; criar comunidade, fóruns, respostas, grupos, notificações e moderação com permissões.
- Criar flashcards e repetição espaçada, mapa de competências calculado, entrevista técnica, currículo PDF, central de ajuda/IA opcional e preferências de acessibilidade.
- Acrescentar mais testes automatizados de front-end, integração, permissões administrativas e acessibilidade; fazer revisão visual manual em desktop e celular.

## Próxima sequência recomendada

1. Normalizar cursos, módulos, aulas, exercícios e avaliações em tabelas do banco, preservando o catálogo e o progresso atuais por migration.
2. Completar primeiro os currículos prioritários de Lógica, HTML, CSS, JavaScript, Node, Express, React, Python, SQL, Git, APIs REST e Docker.
3. Implementar avaliações e regras de conclusão; só então emitir certificados.
4. Construir trilhas, projetos/labs, gamificação e o CRUD administrativo sobre conteúdo persistido.
5. Adicionar a comunidade, calendário sincronizado e recursos de preparação profissional; verificar vídeo com fontes antes de cadastrar.
