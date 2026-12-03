const quiz = (prompt, options, answerIndex, explanation) => ({ prompt, options, answerIndex, explanation });
const lesson = (slug, title, summary, content, code, language = 'javascript', exercise = null, legacyKey = null) => ({
  slug, title, summary, content, code, language, exercise, legacyKey, durationMinutes: 12, videoUrl: null,
});

const courses = [
  {
    id: 'logic', slug: 'logica-programacao', name: 'Lógica de Programação', tag: '01', category: 'Fundamentos', level: 'Iniciante', durationHours: 4,
    description: 'Aprenda a decompor problemas e transformar ideias em algoritmos claros.',
    objectives: ['Decompor problemas em passos menores', 'Usar variáveis, decisões e repetições', 'Escrever e testar pseudocódigo'], prerequisites: [],
    modules: [
      { slug: 'pensamento', title: 'Pensamento computacional', lessons: [
        lesson('logica-decompor-problemas', 'Decompondo problemas', 'Comece pelo resultado esperado e divida o caminho em tarefas observáveis.', 'Um algoritmo é uma sequência finita de instruções. Antes de programar, descreva entradas, transformação e saída. Para uma receita, a entrada são os ingredientes; a transformação são os passos; a saída é o prato pronto.', 'Entrada: lista de tarefas\nSaída: tarefas concluídas\n1. Separar tarefas\n2. Ordenar por prioridade\n3. Executar a primeira\n4. Repetir até terminar', 'text', quiz('Qual é uma boa primeira etapa ao resolver um problema?', ['Escrever código sem planejar', 'Identificar entradas e resultado esperado', 'Adicionar mais variáveis'], 1, 'Entradas e saída deixam o problema delimitado antes da implementação.')),
        lesson('logica-algoritmo', 'Algoritmos e pseudocódigo', 'Descreva a solução em linguagem simples antes de escolher uma linguagem.', 'Pseudocódigo comunica a lógica sem depender da sintaxe de uma linguagem. Use verbos, nomes claros e uma ordem que outra pessoa consiga seguir. Depois, teste o roteiro com exemplos pequenos.', 'INÍCIO\n  leia nome\n  escreva "Olá, " + nome\nFIM', 'text'),
      ] },
      { slug: 'controle', title: 'Dados e fluxo', lessons: [
        lesson('logica-condicoes', 'Decisões com condições', 'Condições escolhem um caminho com base em uma expressão verdadeira ou falsa.', 'Uma decisão precisa cobrir os casos relevantes. Para uma aprovação, compare a nota com o mínimo e explicite também o caso contrário. Teste o valor no limite, abaixo e acima dele.', 'SE nota >= 7\n  escreva "Aprovado"\nSENÃO\n  escreva "Em recuperação"\nFIM SE', 'text', quiz('Uma condição produz qual tipo de resultado?', ['Verdadeiro ou falso', 'Sempre um texto', 'Uma lista ordenada'], 0, 'Expressões relacionais são avaliadas como verdadeiras ou falsas.')),
        lesson('logica-repeticoes', 'Repetições e contadores', 'Use laços para executar um passo várias vezes sem copiar instruções.', 'Um laço precisa de uma condição de parada. Um contador que não muda pode criar repetição infinita; por isso, atualize-o a cada rodada e teste o primeiro e o último valor.', 'contador = 1\nENQUANTO contador <= 3\n  escreva contador\n  contador = contador + 1\nFIM ENQUANTO', 'text'),
      ] },
    ],
  },
  {
    id: 'html', slug: 'html', name: 'HTML5', tag: 'H5', category: 'Front-end', level: 'Iniciante', durationHours: 3,
    description: 'Estruture páginas acessíveis com elementos semânticos e formulários bem definidos.',
    objectives: ['Montar a estrutura de um documento HTML', 'Escolher elementos semânticos', 'Criar links, imagens e formulários acessíveis'], prerequisites: [],
    modules: [
      { slug: 'estrutura', title: 'Estrutura da página', lessons: [
        lesson('html-documento', 'Um documento HTML', 'Conheça doctype, metadados e a divisão entre head e body.', 'O navegador interpreta a árvore de elementos, não o recuo visual do arquivo. O idioma correto ajuda tecnologias assistivas e mecanismos de busca. Coloque o conteúdo visível em body e informações do documento em head.', '<!doctype html>\n<html lang="pt-BR">\n  <head><meta charset="utf-8"><title>Minha página</title></head>\n  <body><h1>Olá, web</h1></body>\n</html>', 'html', quiz('Em qual elemento fica o conteúdo exibido na página?', ['head', 'body', 'meta'], 1, 'O body reúne o conteúdo apresentado ao usuário.')),
        lesson('html-semantica', 'Semântica e hierarquia', 'Use títulos em ordem lógica e landmarks que expliquem a função de cada região.', 'header identifica a introdução da página; nav reúne navegação; main marca o conteúdo principal; article representa uma peça independente; footer encerra a página ou seção. Use h1–h6 pela hierarquia do conteúdo, não pelo tamanho visual.', '<header><nav aria-label="Principal">...</nav></header>\n<main><article><h1>Guia de HTML</h1><p>Conteúdo...</p></article></main>\n<footer>DevAcademy</footer>', 'html'),
      ] },
      { slug: 'conteudo', title: 'Conteúdo e formulários', lessons: [
        lesson('html-links-imagens', 'Links e imagens', 'Escreva destinos de link descritivos e textos alternativos que transmitam o propósito da imagem.', 'Texto alternativo descreve a informação relevante da imagem. Para uma imagem decorativa, alt vazio evita leitura redundante. Links como “saiba mais” perdem contexto; prefira indicar o destino ou a ação.', '<a href="/cursos">Ver cursos de programação</a>\n<img src="grafico.png" alt="Progresso semanal: 4 de 5 aulas">', 'html', quiz('Como marcar uma imagem puramente decorativa?', ['Omitir o atributo alt', 'Usar alt vazio: alt=""', 'Repetir o nome do arquivo'], 1, 'Alt vazio informa às tecnologias assistivas que a imagem não acrescenta conteúdo.')),
        lesson('html-formularios', 'Formulários acessíveis', 'Associe rótulos aos campos, indique formatos e use validação nativa com mensagens claras.', 'O atributo for do label deve corresponder ao id do input. Escolha o tipo de campo adequado e use required apenas quando o dado for necessário. Validação no navegador melhora a experiência, mas o servidor também deve validar.', '<label for="email">E-mail</label>\n<input id="email" name="email" type="email" autocomplete="email" required>', 'html'),
      ] },
    ],
  },
  {
    id: 'css', slug: 'css', name: 'CSS3', tag: 'C3', category: 'Front-end', level: 'Iniciante', durationHours: 5,
    description: 'Domine cascata, layouts responsivos e fundamentos visuais para interfaces web.',
    objectives: ['Entender cascata e especificidade', 'Construir layouts com Flexbox e Grid', 'Adaptar interfaces a telas menores'], prerequisites: ['HTML básico'],
    modules: [
      { slug: 'fundamentos', title: 'Fundamentos de CSS', lessons: [
        lesson('css-seletores', 'Seletores e cascata', 'A cascata resolve conflitos por origem, importância, especificidade e ordem.', 'Prefira classes reutilizáveis a seletores profundos. Um estilo previsível facilita a manutenção. Use ferramentas do navegador para descobrir qual regra está vencendo e evite aumentar especificidade sem necessidade.', '.card { color: #e8eaf2; }\n.card--destaque { border-color: #8b7cff; }', 'css', quiz('Qual seletor é mais simples de reutilizar em vários elementos?', ['Uma classe', 'Um seletor baseado em posição', 'Um seletor com muitos níveis'], 0, 'Classes expressam uma intenção reutilizável sem depender da estrutura interna.')),
        lesson('css-box-model', 'Box model e espaçamento', 'O box model define como conteúdo, padding, borda e margem ocupam espaço.', 'box-sizing: border-box inclui padding e borda na largura declarada. Espaçamentos consistentes ajudam a criar ritmo visual. Use gap em layouts para separar itens sem acumular margens imprevisíveis.', '* { box-sizing: border-box; }\n.card { padding: 1.5rem; border: 1px solid #30364b; }', 'css'),
      ] },
      { slug: 'layout', title: 'Layouts responsivos', lessons: [
        lesson('css-flexbox', 'Flexbox para uma dimensão', 'Flexbox distribui itens ao longo de um eixo principal e alinha no eixo cruzado.', 'Use flex para barras, grupos de ações e componentes em linha. Defina gap para o espaçamento e permita quebra quando os itens não couberem. Não use margens fixas para simular alinhamento.', '.toolbar { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }', 'css', quiz('Qual propriedade cria espaço constante entre itens flex?', ['gap', 'z-index', 'opacity'], 0, 'gap controla o espaço entre os itens sem alterar o conteúdo.')),
        lesson('css-grid', 'Grid e breakpoints', 'CSS Grid organiza conteúdo em linhas e colunas; media queries adaptam a composição.', 'Comece pelo conteúdo e reduza colunas conforme a tela encolhe. minmax e auto-fit criam grades fluidas. Breakpoints devem responder quando o layout deixa de caber, não a modelos específicos de aparelho.', '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; }', 'css'),
      ] },
    ],
  },
  {
    id: 'js', slug: 'javascript', name: 'JavaScript', tag: 'JS', category: 'Front-end', level: 'Iniciante', durationHours: 8,
    description: 'Construa interações com variáveis, funções, arrays, objetos e programação assíncrona.',
    objectives: ['Declarar variáveis com escopo adequado', 'Criar funções reutilizáveis', 'Transformar coleções e consumir APIs'], prerequisites: ['HTML básico'],
    modules: [
      { slug: 'base', title: 'Fundamentos da linguagem', lessons: [
        lesson('javascript-variaveis', 'Variáveis e tipos', 'Use const por padrão e let quando precisar reatribuir; prefira nomes que expressem o significado.', 'JavaScript distingue valores primitivos de objetos. typeof ajuda a inspecionar alguns tipos, mas arrays também são objetos. Converta dados externos explicitamente e evite depender de coerção implícita.', 'const estudante = "Lia";\nlet aulasConcluidas = 0;\naulasConcluidas += 1;', 'javascript', quiz('Quando usar let em vez de const?', ['Quando o valor precisa ser reatribuído', 'Em todas as variáveis', 'Para criar um tipo novo'], 0, 'let permite reatribuição; const impede reatribuir a variável.')),
        lesson('javascript-funcoes', 'Funções e parâmetros', 'Funções nomeadas e arrow functions encapsulam responsabilidades com entradas e retorno explícitos.', 'Funções pequenas são mais fáceis de testar. Retorne o resultado em vez de alterar estado distante. Parâmetros padrão ajudam a definir comportamento quando um argumento opcional não é passado.', 'const somar = (a, b = 0) => a + b;\nconst total = somar(4, 3);', 'javascript', null, 'js-1'),
      ] },
      { slug: 'colecoes', title: 'Coleções e assincronia', lessons: [
        lesson('javascript-arrays', 'Arrays e transformação de dados', 'map, filter e find expressam transformações e buscas sem alterar a coleção original.', 'Encadeie operações quando cada passo tiver um objetivo claro. Use reduce apenas quando precisar acumular um resultado. Retorne sempre um valor em callbacks de map e mantenha funções sem efeitos colaterais.', 'const nomes = alunos.filter(a => a.ativo).map(a => a.nome);\nconst primeiro = nomes.find(nome => nome.startsWith("A"));', 'javascript', quiz('Qual método cria um novo array transformando cada item?', ['map', 'find', 'push'], 0, 'map retorna um array com o resultado da função aplicada a cada elemento.')),
        lesson('javascript-fetch', 'Promises e Fetch', 'Promises representam operações futuras; async/await permite escrever fluxos assíncronos com clareza.', 'Fetch rejeita em falhas de rede, mas uma resposta HTTP 404 ainda é uma resposta resolvida. Confira response.ok, trate erros e mostre um estado de carregamento enquanto aguarda.', 'async function carregarCursos() {\n  const resposta = await fetch("/api/courses");\n  if (!resposta.ok) throw new Error("Falha ao carregar");\n  return resposta.json();\n}', 'javascript'),
      ] },
    ],
  },
  {
    id: 'node', slug: 'nodejs', name: 'Node.js', tag: 'N', category: 'Back-end', level: 'Intermediário', durationHours: 6,
    description: 'Entenda o runtime JavaScript no servidor, módulos e operações assíncronas.',
    objectives: ['Executar JavaScript fora do navegador', 'Usar módulos e APIs nativas', 'Tratar operações de I/O sem bloquear o servidor'], prerequisites: ['JavaScript básico'],
    modules: [
      { slug: 'runtime', title: 'Runtime e módulos', lessons: [
        lesson('node-runtime', 'O runtime Node.js', 'Node combina o motor JavaScript com APIs de sistema para arquivos, rede e processos.', 'O event loop coordena tarefas de I/O e callbacks. Operações demoradas não devem bloquear a thread principal. Use APIs assíncronas e mantenha o processo responsável por uma tarefa clara.', 'const { readFile } = require("node:fs/promises");\nconst texto = await readFile("dados.txt", "utf8");\nconsole.log(texto);', 'javascript', quiz('Para que serve o event loop?', ['Coordenar callbacks e operações assíncronas', 'Criar HTML automaticamente', 'Substituir o sistema de arquivos'], 0, 'O event loop coordena a execução de tarefas assíncronas do processo.')),
        lesson('node-modulos', 'Módulos e dependências', 'CommonJS usa require/module.exports; módulos ES usam import/export.', 'Separe responsabilidades em módulos e declare dependências no package.json. O lockfile registra resoluções exatas para instalações repetíveis. Não versionar node_modules reduz ruído e evita divergência entre ambientes.', 'const formatar = valor => String(valor).trim();\nmodule.exports = { formatar };', 'javascript', null, 'node-0'),
      ] },
      { slug: 'servicos', title: 'Serviços e erros', lessons: [
        lesson('node-http', 'Servidor HTTP básico', 'Um servidor HTTP recebe uma requisição e devolve status, cabeçalhos e corpo.', 'Status e cabeçalhos fazem parte do contrato. Valide a entrada e encerre a resposta em todos os caminhos. Para aplicações maiores, um framework organiza o roteamento e os middlewares.', 'const http = require("node:http");\nhttp.createServer((req, res) => {\n  res.writeHead(200, { "Content-Type": "text/plain" });\n  res.end("Olá, Node");\n}).listen(3000);', 'javascript', quiz('Que componente indica o resultado de uma resposta HTTP?', ['Status code', 'Nome da variável', 'Comentário do código'], 0, 'O status code comunica sucesso, redirecionamento ou erro ao cliente.')),
        lesson('node-erros', 'Erros e configuração', 'Configuração por ambiente separa credenciais e endereços da lógica do programa.', 'Nunca grave tokens, senhas ou chaves no repositório. Diferencie erros esperados de falhas inesperadas, registre contexto seguro e feche conexões no encerramento do processo.', 'const port = Number(process.env.PORT || 3000);\nif (!Number.isInteger(port)) throw new Error("PORT inválida");', 'javascript', null, 'node-1'),
      ] },
    ],
  },
  {
    id: 'express', slug: 'express', name: 'Express.js', tag: 'EX', category: 'Back-end', level: 'Intermediário', durationHours: 5,
    description: 'Construa APIs REST organizadas com rotas, middlewares e validação.',
    objectives: ['Criar rotas HTTP', 'Validar requisições e responder com status apropriados', 'Organizar controllers e middlewares'], prerequisites: ['JavaScript e Node.js'],
    modules: [
      { slug: 'rotas', title: 'Rotas REST', lessons: [
        lesson('express-rotas', 'Rotas e recursos', 'Rotas mapeiam métodos HTTP e caminhos para operações sobre recursos.', 'GET consulta, POST cria, PATCH altera parcialmente e DELETE remove. Use parâmetros de caminho para identificar recursos, query strings para filtros e o corpo JSON para dados enviados.', 'app.get("/api/cursos/:slug", async (req, res) => {\n  const curso = await buscarCurso(req.params.slug);\n  if (!curso) return res.status(404).json({ error: "Não encontrado" });\n  return res.json(curso);\n});', 'javascript', quiz('Qual método costuma representar a criação de um recurso?', ['GET', 'POST', 'HEAD'], 1, 'POST envia os dados necessários para criar um recurso.')),
        lesson('express-json', 'JSON e validação', 'Faça parsing com limite de tamanho e valide tipo, formato e limites antes de chamar a regra de negócio.', 'Validação no servidor é obrigatória mesmo que a interface tenha campos obrigatórios. Rejeite o que não atende ao contrato e use parâmetros Sequelize em vez de concatenar SQL.', 'app.use(express.json({ limit: "20kb" }));\napp.post("/api/feedback", validarFeedback, criarFeedback);', 'javascript', null, 'node-1'),
      ] },
      { slug: 'arquitetura', title: 'Middlewares e erros', lessons: [
        lesson('express-middlewares', 'Middlewares', 'Middlewares podem autenticar, validar, registrar ou alterar a requisição antes do controller.', 'A ordem de registro importa. Um middleware chama next para seguir; um erro usa next(error) e chega ao tratamento central. Evite misturar regras de negócio dentro do arquivo de rotas.', 'function exigirToken(req, res, next) {\n  if (!req.get("authorization")) return res.status(401).json({ error: "Não autenticado" });\n  next();\n}', 'javascript', quiz('Como um middleware passa o controle normalmente?', ['next()', 'return process.exit()', 'res.end() obrigatório'], 0, 'next() entrega o controle ao próximo middleware/handler.')),
        lesson('express-erros', 'Erros centralizados', 'Um handler de erro consistente mantém respostas previsíveis e evita expor detalhes internos.', 'No Express, um handler de erro recebe quatro parâmetros. Registre detalhes no servidor, mas retorne ao cliente uma mensagem segura e um código HTTP que represente o caso.', 'app.use((error, req, res, next) => {\n  console.error(error);\n  res.status(500).json({ error: "Erro interno" });\n});', 'javascript'),
      ] },
    ],
  },
  {
    id: 'python', slug: 'python', name: 'Python', tag: 'Py', category: 'Linguagens', level: 'Iniciante', durationHours: 7,
    description: 'Aprenda a sintaxe Python e organize dados com coleções e funções.',
    objectives: ['Escrever scripts legíveis', 'Usar listas e dicionários', 'Criar funções e tratar exceções'], prerequisites: [],
    modules: [
      { slug: 'sintaxe', title: 'Sintaxe e controle', lessons: [
        lesson('python-variaveis', 'Variáveis e tipos', 'Python usa indentação para delimitar blocos e infere tipos a partir dos valores.', 'Nomes em snake_case tornam variáveis e funções fáceis de ler. str, int e float convertem entradas quando necessário. input sempre retorna texto; trate valores inválidos ao converter.', 'nome = input("Seu nome: ").strip()\nprint(f"Olá, {nome}!")', 'python', quiz('Qual é a forma idiomática de nomear uma variável Python?', ['minhaVariavel', 'minha_variavel', 'MINHA-VARIAVEL'], 1, 'Python normalmente usa snake_case em nomes de variáveis e funções.')),
        lesson('python-controle', 'Condições e laços', 'if/elif/else selecionam caminhos; for percorre itens de uma coleção.', 'range cria uma sequência de inteiros para repetição. Use break apenas quando a saída antecipada deixa o fluxo mais claro. A indentação correta faz parte da sintaxe e da leitura do programa.', 'for numero in range(1, 4):\n    if numero % 2 == 0:\n        print(f"{numero} é par")', 'python'),
      ] },
      { slug: 'colecoes', title: 'Funções e dados', lessons: [
        lesson('python-colecoes', 'Listas e dicionários', 'Listas mantêm uma sequência; dicionários associam chaves a valores.', 'Escolha a estrutura pelo tipo de acesso necessário. Use compreensão de listas para transformações diretas, mas prefira um laço explícito quando houver várias decisões.', 'aluno = {"nome": "Nina", "aulas": ["variáveis", "funções"]}\nconcluidas = [aula.upper() for aula in aluno["aulas"]]', 'python', quiz('Qual estrutura associa uma chave a um valor?', ['set', 'dict', 'range'], 1, 'Dicionários guardam pares de chave e valor.')),
        lesson('python-funcoes', 'Funções e exceções', 'Funções definem contratos pequenos; exceções tratam situações que impedem o fluxo esperado.', 'Evite capturar Exception sem motivo, porque isso esconde defeitos. Capture erros específicos, acrescente contexto e mantenha a responsabilidade de cada função explícita.', 'def dividir(total, partes):\n    if partes == 0:\n        raise ValueError("partes deve ser diferente de zero")\n    return total / partes', 'python'),
      ] },
    ],
  },
  {
    id: 'react', slug: 'react', name: 'React.js', tag: 'R', category: 'Front-end', level: 'Intermediário', durationHours: 8,
    description: 'Construa interfaces em componentes e mantenha a tela sincronizada com estado.',
    objectives: ['Compor interfaces com componentes', 'Renderizar listas com chaves estáveis', 'Gerenciar estado e efeitos'], prerequisites: ['JavaScript e HTML'],
    modules: [
      { slug: 'componentes', title: 'Componentes e props', lessons: [
        lesson('react-componentes', 'Componentes reutilizáveis', 'Um componente recebe dados e descreve uma parte da interface como função de props e estado.', 'Extraia componentes quando houver uma responsabilidade clara. Nomes começam com letra maiúscula. O JSX é uma sintaxe transformada em chamadas JavaScript e precisa retornar uma árvore válida.', 'function Saudacao({ nome }) {\n  return <h2>Olá, {nome}</h2>;\n}', 'jsx', quiz('O que uma prop representa?', ['Um dado recebido pelo componente', 'Uma rota HTTP', 'Uma tabela do banco'], 0, 'Props são entradas que o componente recebe do pai.')),
        lesson('react-listas', 'Listas e composição', 'map renderiza coleções e uma key estável ajuda React a identificar cada item entre atualizações.', 'Use o identificador do domínio como key, evitando índices quando a lista pode mudar. Componha layouts em componentes menores em vez de duplicar marcação.', 'const Cursos = ({ cursos }) => (\n  <ul>{cursos.map(curso => <li key={curso.id}>{curso.nome}</li>)}</ul>\n);', 'jsx', null, 'react-0'),
      ] },
      { slug: 'estado', title: 'Estado e efeitos', lessons: [
        lesson('react-estado', 'Estado local', 'useState mantém valores que mudam durante a interação e provocam uma nova renderização.', 'Atualize o estado a partir do valor anterior quando a próxima forma depender dele. Não altere arrays e objetos no mesmo lugar; crie novos valores com spread ou métodos de transformação.', 'const [aberto, setAberto] = useState(false);\n<button onClick={() => setAberto(valor => !valor)}>Alternar</button>', 'jsx', quiz('O que ocorre ao atualizar o estado com useState?', ['React renderiza novamente o componente', 'O servidor reinicia', 'O CSS é removido'], 0, 'Uma atualização de estado agenda uma renderização com o valor novo.')),
        lesson('react-efeitos', 'Efeitos e carregamento', 'useEffect sincroniza o componente com sistemas externos como uma API ou listener.', 'A lista de dependências descreve os valores usados pelo efeito. Cancele ou ignore respostas antigas quando a tela desmontar ou a busca mudar, evitando atualizações obsoletas.', 'useEffect(() => {\n  const controller = new AbortController();\n  carregar({ signal: controller.signal });\n  return () => controller.abort();\n}, []);', 'jsx'),
      ] },
    ],
  },
  {
    id: 'sql', slug: 'sql', name: 'SQL e Banco de Dados', tag: 'DB', category: 'Dados', level: 'Iniciante', durationHours: 7,
    description: 'Modele dados relacionais e consulte informações com SQL seguro.',
    objectives: ['Entender tabelas e chaves', 'Escrever consultas com filtros e junções', 'Evitar concatenação insegura em queries'], prerequisites: [],
    modules: [
      { slug: 'relacional', title: 'Modelo relacional', lessons: [
        lesson('sql-tabelas', 'Tabelas, chaves e relações', 'Uma chave primária identifica uma linha; uma chave estrangeira conecta entidades relacionadas.', 'Normalize os dados para reduzir duplicação e manter consistência. Uma tabela de associação representa relações muitos-para-muitos. Defina restrições para impedir estados inválidos no próprio banco.', 'CREATE TABLE alunos (\n  id INTEGER PRIMARY KEY,\n  nome TEXT NOT NULL,\n  email TEXT UNIQUE NOT NULL\n);', 'sql', quiz('Para que serve uma chave estrangeira?', ['Ligar registros de tabelas relacionadas', 'Ordenar uma tabela automaticamente', 'Criptografar a consulta'], 0, 'A chave estrangeira garante a referência a um registro relacionado.')),
        lesson('sql-crud', 'Criar e alterar dados', 'INSERT adiciona linhas; UPDATE altera registros filtrados e DELETE remove.', 'Antes de UPDATE ou DELETE, confira a condição WHERE com uma consulta SELECT. Transações permitem confirmar todas as alterações juntas ou revertê-las em caso de erro.', 'INSERT INTO alunos (nome, email) VALUES (?, ?);\nUPDATE alunos SET nome = ? WHERE id = ?;', 'sql', null, 'html-0'),
      ] },
      { slug: 'consultas', title: 'Consultas e integridade', lessons: [
        lesson('sql-select', 'SELECT, filtros e ordenação', 'SELECT define as colunas; WHERE filtra linhas; ORDER BY organiza o resultado.', 'LIMIT é útil para páginas e inspeção. Use parâmetros na aplicação para que valores sejam tratados como dados e não como parte do comando SQL.', 'SELECT nome, email\nFROM alunos\nWHERE ativo = true\nORDER BY nome\nLIMIT 20;', 'sql', quiz('Qual cláusula filtra as linhas de um SELECT?', ['WHERE', 'ORDER BY', 'CREATE'], 0, 'WHERE aplica condições para selecionar linhas.')),
        lesson('sql-join', 'JOIN e agregações', 'JOIN combina linhas relacionadas; GROUP BY agrupa resultados para funções como COUNT.', 'Indique a condição de junção com a chave que conecta as tabelas. LEFT JOIN mantém linhas sem correspondência à direita. Use HAVING para filtrar grupos já agregados.', 'SELECT cursos.titulo, COUNT(matriculas.id) AS alunos\nFROM cursos\nLEFT JOIN matriculas ON matriculas.curso_id = cursos.id\nGROUP BY cursos.id, cursos.titulo;', 'sql'),
      ] },
    ],
  },
  {
    id: 'git', slug: 'git-github', name: 'Git e GitHub', tag: 'G', category: 'Ferramentas', level: 'Iniciante', durationHours: 4,
    description: 'Versione projetos, escreva commits úteis e colabore com branches e pull requests.',
    objectives: ['Criar commits pequenos e descritivos', 'Trabalhar com branches', 'Revisar mudanças em pull requests'], prerequisites: [],
    modules: [
      { slug: 'historico', title: 'Histórico local', lessons: [
        lesson('git-snapshot', 'Repositório e commits', 'Git registra snapshots do projeto e aponta cada commit para um estado reproduzível.', 'O working tree pode ter alterações não preparadas, staged ou registradas em commit. Faça commits focados e use mensagens que resumam a intenção da mudança.', 'git init\ngit add src/\ngit commit -m "feat: adiciona catálogo de cursos"', 'bash', quiz('Qual comando registra um commit com as alterações staged?', ['git push', 'git commit', 'git status'], 1, 'git commit cria um ponto no histórico local.')),
        lesson('git-branch', 'Branches e integração', 'Branches permitem desenvolver uma mudança isolada e integrá-la depois.', 'Atualize sua branch com o trabalho compartilhado antes de abrir uma revisão. Conflitos exigem comparar as duas intenções, editar o arquivo e registrar a resolução; não escolha um lado às cegas.', 'git switch -c feat/perfil\ngit add .\ngit commit -m "feat: cria perfil do aluno"', 'bash', null, 'html-1'),
      ] },
      { slug: 'colaboracao', title: 'GitHub e colaboração', lessons: [
        lesson('git-remoto', 'Remotos e push', 'Um remoto aponta para um repositório compartilhado; push publica commits locais.', 'Antes de publicar, confira o diff e remova segredos, arquivos gerados e dados pessoais. .gitignore reduz commits acidentais, mas não substitui a revisão do que já foi staged.', 'git remote add origin https://github.com/usuario/projeto.git\ngit push -u origin main', 'bash', quiz('O que deve ser conferido antes de enviar alterações?', ['O diff e possíveis segredos', 'Somente o nome da branch', 'A cor do terminal'], 0, 'Revisar o diff ajuda a evitar publicar credenciais e arquivos indesejados.')),
        lesson('git-review', 'Pull requests e revisão', 'Uma pull request explica contexto, mudanças e evidências para que outras pessoas revisem.', 'Peça revisão pequena e objetiva. Responda comentários com alterações ou contexto e valide a integração com testes automatizados. A revisão melhora qualidade e dissemina conhecimento da equipe.', 'git fetch origin\ngit log --oneline --graph --all', 'bash'),
      ] },
    ],
  },
  {
    id: 'api-rest', slug: 'api-rest', name: 'APIs REST com Express', tag: 'API', category: 'Back-end', level: 'Intermediário', durationHours: 5,
    description: 'Modele recursos HTTP e organize uma API Express com validação e respostas consistentes.',
    objectives: ['Modelar recursos e rotas HTTP', 'Escolher métodos e status adequados', 'Validar entradas e tratar erros'], prerequisites: ['JavaScript básico', 'Node.js básico'],
    modules: [
      { slug: 'contratos-http', title: 'Contratos HTTP', lessons: [
        lesson('api-recursos', 'Recursos e rotas', 'Uma API organiza dados como recursos endereçados por URLs consistentes.', 'Prefira nomes no plural para coleções e identificadores para itens. A URL descreve o recurso; o método HTTP descreve a operação. Evite verbos no caminho quando o método já expressa a ação.', 'GET /api/cursos\nGET /api/cursos/:id\nPOST /api/cursos\nDELETE /api/cursos/:id', 'text', quiz('Qual rota representa melhor a coleção de cursos?', ['/api/listarCursos', '/api/cursos', '/api/get-all'], 1, 'O recurso no plural deixa a coleção explícita e independe da operação.')),
        lesson('api-metodos-status', 'Métodos e status HTTP', 'Métodos indicam a intenção da requisição; o status comunica o resultado para o cliente.', 'GET deve ser seguro e não alterar estado. POST costuma criar um recurso; PUT substitui uma representação; PATCH altera campos selecionados. Retorne 201 ao criar e 404 quando o recurso não existir.', 'app.post("/api/cursos", async (req, res) => {\n  const curso = await criarCurso(req.body);\n  res.status(201).json(curso);\n});', 'javascript', quiz('Qual status costuma confirmar a criação de um recurso?', ['200', '201', '404'], 1, '201 Created confirma que um novo recurso foi criado.')),
      ] },
      { slug: 'implementacao-api', title: 'Implementação e qualidade', lessons: [
        lesson('api-validacao', 'Validação na borda', 'Valide tipos, limites e formatos antes de executar regras de negócio.', 'O cliente pode oferecer validação para orientar a pessoa, mas o servidor precisa repetir as verificações porque qualquer cliente pode chamar a API. Normalize espaços e e-mail antes de persistir e responda com um erro previsível.', 'function validarCurso(body) {\n  if (typeof body?.title !== "string" || body.title.trim().length < 3) {\n    return { valid: false, message: "Informe um título." };\n  }\n  return { valid: true, title: body.title.trim() };\n}', 'javascript', quiz('Onde deve ficar a validação que protege os dados persistidos?', ['Somente no navegador', 'No servidor', 'Em uma mensagem de sucesso'], 1, 'A API é a fronteira confiável e valida toda entrada recebida.')),
        lesson('api-erros', 'Erros e respostas consistentes', 'Uma API previsível mantém o mesmo formato de erro em rotas diferentes.', 'Centralize o tratamento de exceções para separar regra de negócio de detalhes HTTP. Não envie stack trace ou credenciais ao cliente. Registre contexto útil no servidor sem incluir dados secretos.', 'app.use((error, req, res, next) => {\n  const status = error.statusCode || 500;\n  res.status(status).json({\n    error: status === 500 ? "Erro interno." : error.message,\n    code: error.code || "INTERNAL_ERROR"\n  });\n});', 'javascript'),
      ] },
    ],
  },
  {
    id: 'docker', slug: 'docker', name: 'Docker: primeiros containers', tag: 'DK', category: 'DevOps', level: 'Iniciante', durationHours: 4,
    description: 'Empacote uma aplicação em imagens reproduzíveis e conecte serviços isolados.',
    objectives: ['Distinguir imagem de container', 'Escrever um Dockerfile reproduzível', 'Persistir dados e conectar serviços'], prerequisites: ['Terminal básico', 'Noções de aplicações web'],
    modules: [
      { slug: 'containers', title: 'Imagens e containers', lessons: [
        lesson('docker-imagem-container', 'Imagem e container', 'Uma imagem é um pacote imutável de camadas; um container é um processo criado a partir dela.', 'O container compartilha o kernel do sistema, mas recebe isolamento de processos e sistema de arquivos. Use imagens com versões explícitas e mantenha o processo principal em primeiro plano para que o runtime acompanhe seu ciclo de vida.', 'docker pull node:22-alpine\ndocker run --rm node:22-alpine node --version\ndocker image ls', 'bash', quiz('O que é criado quando uma imagem é iniciada?', ['Um container', 'Uma migration', 'Um volume obrigatório'], 0, 'O runtime cria um container a partir da imagem escolhida.')),
        lesson('docker-dockerfile', 'Dockerfile e camadas', 'O Dockerfile descreve os passos para produzir uma imagem repetível.', 'Copie primeiro manifestos de dependência para aproveitar cache quando o código mudar. Use .dockerignore para excluir node_modules, segredos e artefatos locais. Em produção, escolha uma imagem enxuta e execute com usuário sem privilégios.', 'FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY src ./src\nUSER node\nCMD ["node", "src/server.js"]', 'bash', quiz('Por que copiar package.json separado do código?', ['Para reutilizar o cache das dependências', 'Para ignorar validação', 'Para publicar segredos'], 0, 'A camada de instalação muda menos que os arquivos da aplicação.')),
      ] },
      { slug: 'persistencia-rede', title: 'Persistência e comunicação', lessons: [
        lesson('docker-volumes', 'Volumes e dados persistentes', 'O sistema de arquivos do container é descartável; volumes guardam dados fora do ciclo de vida do container.', 'Mapeie somente diretórios que precisam sobreviver a reinícios. Em ambientes locais, um volume nomeado facilita manter um banco entre execuções. Em produção, planeje backup e permissões para os dados.', 'docker volume create academy-data\ndocker run --name db -v academy-data:/var/lib/sqlite minha-imagem-db', 'bash', quiz('Qual recurso mantém dados quando um container é removido?', ['Uma camada temporária', 'Um volume', 'Um alias de shell'], 1, 'Volumes são armazenamentos persistentes gerenciados pelo Docker.')),
        lesson('docker-redes', 'Rede entre serviços', 'Containers na mesma rede podem se localizar pelo nome do serviço.', 'Evite configurar um container para chamar outro por localhost: localhost aponta para o próprio container. Use uma rede definida pelo projeto e injete endereços e senhas por variáveis; nunca grave segredos na imagem.', 'docker network create academy\ndocker run -d --name api --network academy minha-api\ndocker run --rm --network academy curlimages/curl http://api:3000/health', 'bash'),
      ] },
    ],
  },
];

for (const course of courses) {
  course.lessons = course.modules.flatMap((module) => module.lessons);
  course.lessonCount = course.lessons.length;
  course.moduleCount = course.modules.length;
  course.videoAvailable = false;
  for (const item of course.lessons) item.legacyKey = null;
}

const legacyAliases = {
  'javascript-variaveis': 'js-0',
  'javascript-funcoes': 'js-1',
  'node-runtime': 'node-0',
  'express-rotas': 'node-1',
  'html-semantica': 'html-0',
  'css-flexbox': 'html-1',
};
for (const [slug, legacyKey] of Object.entries(legacyAliases)) {
  const item = courses.flatMap((course) => course.lessons).find((candidate) => candidate.slug === slug);
  if (item) item.legacyKey = legacyKey;
}

const javascriptIntro = courses.flatMap((course) => course.lessons).find((item) => item.slug === 'javascript-variaveis');
if (javascriptIntro) {
  javascriptIntro.video = {
    id: 'jS4aFq5-91M',
    title: 'JavaScript Programming - Full Course',
    channel: 'freeCodeCamp.org',
    originalUrl: 'https://www.youtube.com/watch?v=jS4aFq5-91M',
    verifiedAt: '2026-12-02',
  };
}

module.exports = courses;
