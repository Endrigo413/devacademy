# Documentacao tecnica complementar

- [Relatorio operacional](../RELATORIO_OPERACIONAL.md): identificacao, requisitos, arquitetura, dados, manuais, testes e limitacoes.
- [README](../README.md): instalacao, comandos, rotas e contas de demonstracao.
- [Roadmap](../ROADMAP.md): fases e itens pendentes.
- API OpenAPI: executar a aplicacao e abrir `http://localhost:3000/api/docs`.

## Plano de testes

| Grupo | Verificacao | Evidencia atual |
| --- | --- | --- |
| API | Autenticacao, permissoes, progresso e persistencia | 9 testes automatizados da suite Jest |
| Dados | Migrations em SQLite isolado de teste | Coberto pela suite |
| Interface | Build React/Vite | `npm run build` |
| Integracao | Health, login e XP via API local | Smoke HTTP executado nesta entrega |
| Dependencias | Advisories npm | Nao confirmado: registry inacessivel durante `npm audit` |
| Visual/acessibilidade | Desktop, mobile, teclado e leitores de tela | Revisao manual ainda pendente |

## Casos de demonstracao

1. Login de aluno demo e consulta do dashboard.
2. Abrir curso, concluir aula e conferir progresso.
3. Responder exercicio e conferir historico/XP.
4. Abrir `/admin` com aluno e confirmar bloqueio; entrar como admin e observar o painel limitado.
5. Consultar `/api/docs` e `/validar`.
