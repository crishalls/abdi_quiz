/* Banco de questões — ABDI / API Desenvolvimento de TI
   Formato: window.QUESTOES = [ ... ]
   area: "especifica" (0,65) | "institucional" (0,30) | "geral" (0,30)
   fonte: "autoral" ou "fgv"
*/
window.QUESTOES = [
  {
    id: "TI-ES-001",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Modelos de processo",
    enunciado: "O modelo de processo de software cuja principal característica é a análise de riscos ao final de cada ciclo, sendo indicado para projetos grandes e complexos, é o:",
    alternativas: {
      A: "Modelo cascata",
      B: "Modelo espiral",
      C: "Modelo de prototipação",
      D: "Modelo incremental",
      E: "Modelo V"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O cascata é sequencial e rígido, com pouca retroalimentação e sem análise formal de riscos a cada ciclo.",
      B: "Correta. O espiral (Boehm) organiza o desenvolvimento em ciclos com análise de riscos, sendo indicado para projetos grandes e complexos.",
      C: "Errada. A prototipação busca feedback do usuário por meio de versões preliminares, não tem a análise de riscos como eixo.",
      D: "Errada. O incremental entrega o sistema em partes funcionais, mas não tem a análise de riscos como característica central.",
      E: "Errada. O modelo V enfatiza a verificação e validação em cada nível, não a análise de riscos por ciclo."
    },
    pegadinha: "A banca costuma trocar 'incremental' por 'espiral'. O diferencial do espiral é a análise de riscos.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-ES-002",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Engenharia de Requisitos",
    enunciado: "Um requisito que estabelece que o sistema deve responder às consultas em até 2 segundos é classificado como:",
    alternativas: {
      A: "Requisito funcional",
      B: "Requisito não funcional de desempenho",
      C: "Regra de negócio",
      D: "Requisito de domínio",
      E: "Requisito inverso"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O requisito funcional descreve o que o sistema faz (uma função), não o desempenho dessa função.",
      B: "Correta. O tempo de resposta é uma restrição de qualidade, portanto requisito não funcional, na categoria desempenho.",
      C: "Errada. Regra de negócio é uma restrição do domínio do negócio, não uma característica de qualidade.",
      D: "Errada. Requisito de domínio decorre do ramo de atuação (ex.: cálculo de imposto), não do tempo de resposta.",
      E: "Errada. 'Requisito inverso' não é classificação prevista na engenharia de requisitos."
    },
    pegadinha: "Se a frase diz 'o sistema deve consultar', parece funcional. O que define é o critério mensurável ('em até 2 segundos').",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-ES-003",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Técnicas de elicitação",
    enunciado: "Na elicitação de requisitos, a técnica que reúne usuários e especialistas para gerar ideias livremente, sem julgamento na fase inicial, é:",
    alternativas: {
      A: "Entrevista estruturada",
      B: "Brainstorming",
      C: "Prototipação evolutiva",
      D: "Análise de documentos",
      E: "Matriz de rastreabilidade"
    },
    correta: "B",
    comentarios: {
      A: "Errada. A entrevista é conduzida individualmente ou em pequenos grupos, com roteiro, e não tem a regra de 'sem julgamento'.",
      B: "Correta. O brainstorming é a técnica grupal de geração livre de ideias, com suspensão da crítica na fase inicial.",
      C: "Errada. A prototipação valida uma solução com o usuário; não é técnica de geração de ideias em grupo.",
      D: "Errada. A análise documental é fonte passiva de informação, não uma dinâmica de grupo.",
      E: "Errada. Rastreabilidade é atividade de gestão de requisitos, não de elicitação."
    },
    pegadinha: "A FGV mistura técnicas de elicitação com técnicas de validação e de gestão de requisitos.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-ES-004",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "UML",
    enunciado: "Em UML, quando o caso de uso A sempre executa o comportamento do caso de uso B como parte do seu fluxo, a relação é representada por:",
    alternativas: {
      A: "Generalização",
      B: "Extend",
      C: "Include",
      D: "Associação",
      E: "Realização"
    },
    correta: "C",
    comentarios: {
      A: "Errada. Generalização indica herança entre elementos (o filho é um tipo do pai).",
      B: "Errada. Extend representa comportamento opcional ou condicional, que pode ou não ocorrer.",
      C: "Correta. Include indica que o caso de uso base obrigatoriamente executa o comportamento incluído.",
      D: "Errada. Associação apenas liga atores a casos de uso ou elementos, sem indicar execução obrigatória.",
      E: "Errada. Realização liga uma especificação à sua implementação (ex.: classe que realiza uma interface)."
    },
    pegadinha: "Include = obrigatório; extend = opcional/condicional. A banca inverte os dois.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-ES-005",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Arquitetura e padrões",
    enunciado: "No padrão MVC, a responsabilidade de armazenar e recuperar dados e aplicar as regras de negócio cabe ao:",
    alternativas: {
      A: "View",
      B: "Controller",
      C: "Model",
      D: "Router",
      E: "Template engine"
    },
    correta: "C",
    comentarios: {
      A: "Errada. A View cuida da apresentação e da interface com o usuário.",
      B: "Errada. O Controller recebe a entrada do usuário e coordena a interação entre Model e View.",
      C: "Correta. O Model concentra os dados e as regras de negócio, além do acesso à persistência.",
      D: "Errada. Router é um componente de roteamento de requisições, não de regras de negócio.",
      E: "Errada. Template engine é uma ferramenta de renderização de telas, ligada à View."
    },
    pegadinha: "Muita gente acha que o Controller 'faz tudo'. No MVC clássico, regra de negócio é do Model.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-ES-006",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Padrões de projeto",
    enunciado: "O padrão de projeto comportamental que define uma dependência um-para-muitos, de modo que, quando um objeto muda de estado, todos os seus dependentes são notificados automaticamente, é o:",
    alternativas: {
      A: "Singleton",
      B: "Observer",
      C: "Factory Method",
      D: "Adapter",
      E: "Facade"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Singleton garante uma única instância de uma classe.",
      B: "Correta. Observer estabelece a dependência um-para-muitos com notificação automática dos observadores.",
      C: "Errada. Factory Method é criacional e trata da criação de objetos.",
      D: "Errada. Adapter é estrutural e adapta interfaces incompatíveis.",
      E: "Errada. Facade é estrutural e simplifica o acesso a um subsistema."
    },
    pegadinha: "A banca mistura as categorias (criacional, estrutural, comportamental). Observer é comportamental.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-ES-007",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Microsserviços",
    enunciado: "Uma característica típica da arquitetura de microsserviços é:",
    alternativas: {
      A: "Banco de dados único e compartilhado por todos os serviços",
      B: "Implantação monolítica e fortemente acoplada",
      C: "Serviços independentes, com implantação e escalabilidade autônomas",
      D: "Comunicação exclusivamente por chamadas em memória",
      E: "Ausência de contratos de API entre os serviços"
    },
    correta: "C",
    comentarios: {
      A: "Errada. O padrão é cada serviço ter seu próprio banco (database per service), evitando acoplamento.",
      B: "Errada. Microsserviços são o oposto do monolito: implantação independente e baixo acoplamento.",
      C: "Correta. Cada serviço é implantado e escalado de forma independente, com responsabilidade bem definida.",
      D: "Errada. A comunicação costuma ser por rede (HTTP/REST, mensageria), não em memória.",
      E: "Errada. Contratos de API são essenciais para a integração entre serviços."
    },
    pegadinha: "A alternativa 'banco único' parece organizada, mas é justamente o que microsserviços evitam.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-ES-008",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Manutenção de software",
    enunciado: "A manutenção realizada para adaptar o software a mudanças no ambiente, como um novo sistema operacional ou uma nova legislação, é classificada como:",
    alternativas: {
      A: "Corretiva",
      B: "Adaptativa",
      C: "Perfectiva",
      D: "Preventiva",
      E: "Evolutiva"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Corretiva corrige defeitos identificados em produção.",
      B: "Correta. Adaptativa ajusta o software a mudanças externas (ambiente, legislação, hardware).",
      C: "Errada. Perfectiva melhora atributos de qualidade ou adiciona melhorias solicitadas.",
      D: "Errada. Preventiva atua para evitar problemas futuros (ex.: refatoração).",
      E: "Errada. 'Evolutiva' é um termo genérico que pode abranger adaptativa e perfectiva; na classificação clássica, o caso é adaptativa."
    },
    pegadinha: "A banca usa 'evolutiva' como distrator. A classificação clássica é corretiva, adaptativa, perfectiva e preventiva.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-ES-009",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Gestão de requisitos",
    enunciado: "A matriz de rastreabilidade de requisitos tem como principal finalidade:",
    alternativas: {
      A: "Medir o esforço de desenvolvimento",
      B: "Garantir que cada requisito esteja ligado à sua origem e aos artefatos de projeto, implementação e testes",
      C: "Definir a arquitetura física do sistema",
      D: "Substituir os casos de uso",
      E: "Priorizar o backlog do produto"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Esforço é medido por técnicas de estimativa, não pela matriz de rastreabilidade.",
      B: "Correta. A matriz liga requisitos a fontes, casos de uso, classes, código e casos de teste, permitindo análise de impacto.",
      C: "Errada. Arquitetura física é definida em artefatos de arquitetura/deployment.",
      D: "Errada. A matriz complementa os casos de uso; não os substitui.",
      E: "Errada. Priorização de backlog é atividade de gestão ágil, não a finalidade da matriz."
    },
    pegadinha: "Rastreabilidade não é 'controle de mudanças'. É ligação entre requisito e artefatos ao longo do ciclo.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-ES-010",
    area: "especifica",
    bloco: "Engenharia de Software",
    tema: "Qualidade e dívida técnica",
    enunciado: "O conceito de dívida técnica refere-se a:",
    alternativas: {
      A: "Empréstimo financeiro para custear projetos de TI",
      B: "Escolhas de implementação que trazem ganho de curto prazo, mas aumentam o custo de manutenção no futuro",
      C: "Dívida trabalhista da equipe de desenvolvimento",
      D: "Custo de licenças de software adquiridas",
      E: "Atraso no cronograma por falta de orçamento"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Dívida técnica é metáfora de engenharia, não dívida financeira.",
      B: "Correta. A metáfora descreve atalhos técnicos que aceleram a entrega, mas geram juros na forma de manutenção mais cara.",
      C: "Errada. Não tem relação com obrigações trabalhistas.",
      D: "Errada. Licenças são custo operacional, não dívida técnica.",
      E: "Errada. Atraso por orçamento é problema de gestão, não dívida técnica."
    },
    pegadinha: "A banca explora o sentido literal de 'dívida'. O conceito é metafórico: atalho hoje, custo amanhã.",
    fonte: "autoral",
    dificuldade: "facil"
  },

  {
    id: "TI-BD-001",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "Modelo relacional",
    enunciado: "Em um modelo relacional, a chave estrangeira tem como função principal:",
    alternativas: {
      A: "Identificar unicamente cada linha da tabela",
      B: "Estabelecer a integridade referencial entre tabelas",
      C: "Criar automaticamente um índice clusterizado",
      D: "Impedir a exclusão de qualquer registro da tabela",
      E: "Definir a ordem física dos registros em disco"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Quem identifica unicamente cada linha é a chave primária.",
      B: "Correta. A chave estrangeira referencia a chave primária de outra tabela e garante a integridade referencial.",
      C: "Errada. A criação de índice é decisão separada; a FK não cria índice clusterizado automaticamente.",
      D: "Errada. A restrição de exclusão depende da regra definida (RESTRICT, CASCADE, SET NULL).",
      E: "Errada. A ordem física é assunto de índice/clusterização, não da FK."
    },
    pegadinha: "A banca troca chave primária por chave estrangeira. Primária identifica; estrangeira relaciona.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-BD-002",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "Normalização",
    enunciado: "Uma tabela está na Terceira Forma Normal (3FN) quando:",
    alternativas: {
      A: "todos os atributos são atômicos",
      B: "não há dependências parciais em relação à chave",
      C: "não há dependências transitivas de atributos não chave em relação à chave",
      D: "não possui chave estrangeira",
      E: "todos os atributos são multivalorados"
    },
    correta: "C",
    comentarios: {
      A: "Errada. Atributos atômicos são requisito da 1FN.",
      B: "Errada. Ausência de dependência parcial é requisito da 2FN.",
      C: "Correta. A 3FN elimina dependências transitivas entre atributos não chave e a chave.",
      D: "Errada. Chave estrangeira é normal no modelo relacional e não define a 3FN.",
      E: "Errada. Atributos multivalorados violam a 1FN."
    },
    pegadinha: "1FN = atômico; 2FN = sem dependência parcial; 3FN = sem dependência transitiva. A banca embaralha as três.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-BD-003",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "SQL — junções",
    enunciado: "Considere as tabelas A e B. O INNER JOIN entre elas retorna:",
    alternativas: {
      A: "todas as linhas de A, mesmo sem correspondência em B",
      B: "todas as linhas de B, mesmo sem correspondência em A",
      C: "apenas as linhas com correspondência nas duas tabelas",
      D: "o produto cartesiano de A e B",
      E: "a união de A e B, sem duplicatas"
    },
    correta: "C",
    comentarios: {
      A: "Errada. Esse é o comportamento do LEFT JOIN.",
      B: "Errada. Esse é o comportamento do RIGHT JOIN.",
      C: "Correta. O INNER JOIN mantém apenas as combinações em que a condição é satisfeita nas duas tabelas.",
      D: "Errada. O produto cartesiano é o CROSS JOIN (ou JOIN sem condição).",
      E: "Errada. União sem duplicatas é operação de conjunto (UNION), não junção."
    },
    pegadinha: "INNER x LEFT x RIGHT x CROSS. A banca descreve um e pede outro.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-BD-004",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "SQL — agregação",
    enunciado: "Em SQL, a cláusula HAVING é utilizada para:",
    alternativas: {
      A: "filtrar linhas antes do agrupamento",
      B: "filtrar grupos após o agrupamento",
      C: "ordenar o resultado da consulta",
      D: "limitar o número de linhas retornadas",
      E: "renomear colunas no resultado"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O filtro de linhas antes do agrupamento é feito com WHERE.",
      B: "Correta. HAVING aplica condições sobre os grupos formados pelo GROUP BY.",
      C: "Errada. Ordenação é feita com ORDER BY.",
      D: "Errada. Limitar linhas é papel de LIMIT/TOP/FETCH.",
      E: "Errada. Renomear colunas é feito com AS (alias)."
    },
    pegadinha: "WHERE filtra linhas antes do GROUP BY; HAVING filtra grupos depois. A banca inverte.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-BD-005",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "SQL — subconsultas",
    enunciado: "Uma subconsulta escalar é aquela que:",
    alternativas: {
      A: "retorna uma tabela com várias colunas",
      B: "retorna um único valor",
      C: "só pode ser utilizada na cláusula FROM",
      D: "não pode ser utilizada com o operador IN",
      E: "sempre retorna mais de uma linha"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Subconsulta de tabela retorna conjunto de linhas e colunas.",
      B: "Correta. A subconsulta escalar retorna exatamente um valor (uma linha e uma coluna).",
      C: "Errada. Pode aparecer em SELECT, WHERE, HAVING e FROM.",
      D: "Errada. Subconsultas que retornam conjunto podem ser usadas com IN.",
      E: "Errada. Se retornar mais de uma linha, deixa de ser escalar."
    },
    pegadinha: "Escalar = um valor. A banca confunde com subconsulta de tabela.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-BD-006",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "Transações",
    enunciado: "Em transações de banco de dados, a propriedade que garante que uma transação seja executada por completo ou não seja executada é a:",
    alternativas: {
      A: "Atomicidade",
      B: "Consistência",
      C: "Isolamento",
      D: "Durabilidade",
      E: "Integridade"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Atomicidade garante o 'tudo ou nada': se uma parte falhar, a transação é desfeita.",
      B: "Errada. Consistência garante que o banco saia de um estado válido para outro estado válido.",
      C: "Errada. Isolamento trata da concorrência entre transações.",
      D: "Errada. Durabilidade garante que o que foi confirmado permaneça gravado.",
      E: "Errada. Integridade é conceito de restrições, não uma das propriedades ACID."
    },
    pegadinha: "ACID: Atomicidade, Consistência, Isolamento, Durabilidade. A banca descreve uma e nomeia outra.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-BD-007",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "Índices",
    enunciado: "Sobre índices em banco de dados, é correto afirmar que:",
    alternativas: {
      A: "aceleram consultas, mas podem tornar INSERT, UPDATE e DELETE mais lentos",
      B: "aceleram todos os tipos de operação, sem qualquer custo",
      C: "impedem a duplicidade de registros",
      D: "são obrigatórios em toda tabela",
      E: "substituem a chave primária"
    },
    correta: "A",
    comentarios: {
      A: "Correta. O índice acelera leitura, mas precisa ser mantido a cada escrita, o que gera custo.",
      B: "Errada. Não há ganho sem custo: escrita e armazenamento são afetados.",
      C: "Errada. Unicidade é garantida por restrição UNIQUE/PK, não por qualquer índice.",
      D: "Errada. Índices são opcionais e devem ser criados conforme a necessidade.",
      E: "Errada. A chave primária é uma restrição; o índice é estrutura auxiliar de acesso."
    },
    pegadinha: "A banca vende o índice como 'só vantagem'. Todo índice tem custo de manutenção.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-BD-008",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "Integridade referencial",
    enunciado: "Em uma chave estrangeira definida com ON DELETE CASCADE, ao excluir o registro pai:",
    alternativas: {
      A: "a exclusão é bloqueada",
      B: "os registros filhos são excluídos automaticamente",
      C: "os registros filhos ficam com a chave estrangeira nula",
      D: "os registros filhos são movidos para outra tabela",
      E: "nada acontece com os registros filhos"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O bloqueio ocorre com RESTRICT ou NO ACTION.",
      B: "Correta. CASCADE propaga a exclusão aos registros dependentes.",
      C: "Errada. Isso corresponde a ON DELETE SET NULL.",
      D: "Errada. Não existe movimentação automática entre tabelas.",
      E: "Errada. Sem ação configurada, a exclusão pode falhar ou ficar inconsistente, mas o CASCADE age."
    },
    pegadinha: "CASCADE exclui; SET NULL anula; RESTRICT bloqueia. A banca troca as três.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-BD-009",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "Modelagem",
    enunciado: "Em um modelo entidade-relacionamento, um relacionamento 1:N indica que:",
    alternativas: {
      A: "uma ocorrência da entidade A se relaciona com várias de B, e cada B se relaciona com uma de A",
      B: "várias ocorrências de A se relacionam com várias de B",
      C: "cada A se relaciona com exatamente uma B",
      D: "não há relacionamento entre as entidades",
      E: "A e B são a mesma entidade"
    },
    correta: "A",
    comentarios: {
      A: "Correta. No 1:N, um lado se repete no outro, mas cada registro do lado N aponta para um único do lado 1.",
      B: "Errada. Isso descreve N:N, que exige tabela associativa.",
      C: "Errada. Isso descreve 1:1.",
      D: "Errada. O relacionamento existe por definição.",
      E: "Errada. Entidades distintas podem se relacionar; não se tornam a mesma."
    },
    pegadinha: "A banca descreve N:N e chama de 1:N. O 'cada B com uma A' é a chave da distinção.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-BD-010",
    area: "especifica",
    bloco: "Banco de Dados",
    tema: "Comandos SQL",
    enunciado: "Sobre os comandos SQL, é correto afirmar que:",
    alternativas: {
      A: "DELETE remove a estrutura da tabela",
      B: "TRUNCATE remove todas as linhas, mas mantém a estrutura da tabela",
      C: "DROP remove apenas as linhas da tabela",
      D: "TRUNCATE pode ser filtrado com WHERE",
      E: "DELETE remove a tabela e a recria vazia"
    },
    correta: "B",
    comentarios: {
      A: "Errada. DELETE remove linhas; a estrutura permanece.",
      B: "Correta. TRUNCATE esvazia a tabela, mantendo sua definição.",
      C: "Errada. DROP remove a tabela inteira (estrutura e dados).",
      D: "Errada. TRUNCATE não aceita WHERE; é operação de esvaziamento total.",
      E: "Errada. DELETE não recria a tabela."
    },
    pegadinha: "DELETE (linhas, com WHERE), TRUNCATE (todas as linhas, sem WHERE) e DROP (tabela inteira). A banca mistura.",
    fonte: "autoral",
    dificuldade: "facil"
  },

  {
    id: "TI-API-001",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "REST — métodos HTTP",
    enunciado: "Em uma API REST, o método HTTP adequado para atualizar parcialmente um recurso é:",
    alternativas: {
      A: "GET",
      B: "POST",
      C: "PUT",
      D: "PATCH",
      E: "DELETE"
    },
    correta: "D",
    comentarios: {
      A: "Errada. GET é usado para consultar e não deve alterar o recurso.",
      B: "Errada. POST é usado para criar recursos (ou operações não idempotentes).",
      C: "Errada. PUT substitui o recurso por inteiro, não faz atualização parcial.",
      D: "Correta. PATCH aplica alterações parciais ao recurso.",
      E: "Errada. DELETE remove o recurso."
    },
    pegadinha: "PUT substitui o recurso inteiro; PATCH altera só os campos enviados. A banca troca os dois.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-API-002",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "HTTP — status codes",
    enunciado: "O código de status HTTP 201 indica:",
    alternativas: {
      A: "Requisição bem-sucedida, sem conteúdo no corpo",
      B: "Recurso criado com sucesso",
      C: "Falha de autenticação",
      D: "Recurso não encontrado",
      E: "Erro interno do servidor"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Sucesso sem conteúdo é 204 (No Content).",
      B: "Correta. 201 (Created) indica que um novo recurso foi criado.",
      C: "Errada. Falha de autenticação é 401.",
      D: "Errada. Recurso não encontrado é 404.",
      E: "Errada. Erro interno é 500."
    },
    pegadinha: "201 (criado) x 200 (ok) x 204 (sem conteúdo). A banca troca os três.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-API-003",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "Idempotência",
    enunciado: "Entre os métodos HTTP abaixo, o que é idempotente por definição — podendo ser repetido sem alterar o resultado além da primeira execução — é:",
    alternativas: {
      A: "POST",
      B: "PUT",
      C: "PATCH",
      D: "CONNECT",
      E: "Nenhum método HTTP é idempotente"
    },
    correta: "B",
    comentarios: {
      A: "Errada. POST não é idempotente: repetir pode criar vários recursos.",
      B: "Correta. PUT é idempotente: repetir a mesma requisição mantém o mesmo estado final.",
      C: "Errada. PATCH pode não ser idempotente, dependendo da operação aplicada.",
      D: "Errada. CONNECT estabelece túnel; não é o exemplo clássico de idempotência.",
      E: "Errada. GET, PUT e DELETE são idempotentes por definição."
    },
    pegadinha: "DELETE também é idempotente. A banca costuma cobrar PUT e DELETE como idempotentes, e POST como não.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-API-004",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "REST x SOAP",
    enunciado: "Uma característica típica de APIs REST é:",
    alternativas: {
      A: "uso obrigatório de XML e WSDL",
      B: "comunicação baseada em recursos e verbos HTTP",
      C: "protocolo proprietário que dispensa o HTTP",
      D: "manutenção de estado de sessão no servidor por padrão",
      E: "impossibilidade de usar cache"
    },
    correta: "B",
    comentarios: {
      A: "Errada. XML e WSDL são típicos de SOAP.",
      B: "Correta. REST modela recursos identificados por URI e manipulados por verbos HTTP.",
      C: "Errada. REST usa normalmente HTTP e padrões abertos.",
      D: "Errada. REST é stateless: o estado fica no cliente.",
      E: "Errada. REST permite e incentiva o uso de cache HTTP."
    },
    pegadinha: "A banca descreve SOAP e chama de REST. WSDL e XML são a pista do SOAP.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-API-005",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "JSON",
    enunciado: "Sobre o JSON, é correto afirmar que:",
    alternativas: {
      A: "é um formato binário compactado",
      B: "permite comentários nativamente",
      C: "é um formato textual de troca de dados baseado em pares chave-valor",
      D: "exige um schema XSD para ser válido",
      E: "só aceita arrays como estrutura raiz"
    },
    correta: "C",
    comentarios: {
      A: "Errada. JSON é texto, não binário.",
      B: "Errada. O JSON padrão não permite comentários.",
      C: "Correta. JSON representa dados em objetos (chave-valor) e arrays, em formato textual.",
      D: "Errada. XSD é do XML; JSON pode ter JSON Schema, mas não é obrigatório.",
      E: "Errada. A raiz pode ser objeto ou array."
    },
    pegadinha: "A banca confunde JSON com XML e inventa 'comentários' e 'XSD'.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-API-006",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "HTTP x HTTPS",
    enunciado: "O HTTPS difere do HTTP principalmente por:",
    alternativas: {
      A: "utilizar UDP em vez de TCP",
      B: "adicionar uma camada de segurança (TLS) sobre o HTTP",
      C: "não permitir cache",
      D: "usar XML obrigatoriamente",
      E: "ser sempre mais rápido"
    },
    correta: "B",
    comentarios: {
      A: "Errada. HTTPS usa TCP, como o HTTP.",
      B: "Correta. HTTPS é HTTP sobre TLS, garantindo confidencialidade e integridade.",
      C: "Errada. HTTPS permite cache normalmente.",
      D: "Errada. O formato do conteúdo é independente do HTTPS.",
      E: "Errada. O handshake pode até adicionar latência."
    },
    pegadinha: "HTTPS não é 'outro protocolo': é o HTTP com TLS.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-API-007",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "HTTP — status codes",
    enunciado: "O código 401 (Unauthorized) indica:",
    alternativas: {
      A: "ausência de autenticação ou credenciais inválidas",
      B: "usuário autenticado, mas sem permissão para o recurso",
      C: "recurso não encontrado",
      D: "erro interno do servidor",
      E: "recurso criado com sucesso"
    },
    correta: "A",
    comentarios: {
      A: "Correta. 401 indica que a requisição não foi autenticada ou as credenciais são inválidas.",
      B: "Errada. Esse é o 403 (Forbidden).",
      C: "Errada. Recurso não encontrado é 404.",
      D: "Errada. Erro interno é 500.",
      E: "Errada. Criação é 201."
    },
    pegadinha: "401 = não autenticado; 403 = autenticado sem permissão. A banca inverte.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-API-008",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "JWT",
    enunciado: "Sobre o JWT (JSON Web Token), é correto afirmar que:",
    alternativas: {
      A: "o payload é criptografado por padrão",
      B: "é composto por header, payload e assinatura, codificados em Base64URL",
      C: "não pode ser usado em APIs REST",
      D: "substitui o HTTPS",
      E: "é um formato binário proprietário"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O payload é apenas codificado em Base64URL, não criptografado.",
      B: "Correta. O JWT tem três partes: header, payload e signature.",
      C: "Errada. É muito usado em APIs REST para autenticação/autorização.",
      D: "Errada. JWT não substitui o HTTPS; são camadas diferentes.",
      E: "Errada. JWT é textual (Base64URL), não binário."
    },
    pegadinha: "JWT é assinado, não criptografado. Nunca coloque dado sensível no payload.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-API-009",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "CORS",
    enunciado: "Em aplicações web, o CORS é um mecanismo que:",
    alternativas: {
      A: "criptografa as requisições entre cliente e servidor",
      B: "controla quais origens podem acessar recursos de outra origem",
      C: "substitui a autenticação por token",
      D: "impede ataques de SQL injection",
      E: "compacta as respostas HTTP"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Criptografia é papel do TLS/HTTPS.",
      B: "Correta. CORS define, por cabeçalhos HTTP, quais origens o navegador pode acessar.",
      C: "Errada. CORS não autentica usuários.",
      D: "Errada. SQL injection é mitigada com prepared statements e validação.",
      E: "Errada. Compactação é feita por gzip/brotli."
    },
    pegadinha: "CORS é aplicado pelo navegador, não pelo servidor. E o preflight é um OPTIONS.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-API-010",
    area: "especifica",
    bloco: "APIs e Integração",
    tema: "Documentação de APIs",
    enunciado: "O OpenAPI (Swagger) é utilizado para:",
    alternativas: {
      A: "descrever e documentar APIs REST",
      B: "criptografar os dados da API",
      C: "substituir o protocolo HTTP",
      D: "gerenciar o banco de dados",
      E: "compilar código Java"
    },
    correta: "A",
    comentarios: {
      A: "Correta. OpenAPI é uma especificação para descrever APIs REST (endpoints, parâmetros, respostas).",
      B: "Errada. Criptografia é TLS/HTTPS.",
      C: "Errada. OpenAPI descreve a API; não substitui o HTTP.",
      D: "Errada. Banco de dados é outro assunto.",
      E: "Errada. Compilação é papel do JDK."
    },
    pegadinha: "Swagger é o conjunto de ferramentas; OpenAPI é a especificação.",
    fonte: "autoral",
    dificuldade: "facil"
  },

  {
    id: "TI-LW-001",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "Orientação a objetos",
    enunciado: "Na orientação a objetos, o princípio que consiste em esconder o estado interno do objeto e expor apenas o necessário por meio de métodos é:",
    alternativas: {
      A: "Herança",
      B: "Polimorfismo",
      C: "Encapsulamento",
      D: "Abstração",
      E: "Composição"
    },
    correta: "C",
    comentarios: {
      A: "Errada. Herança é reaproveitamento de características entre classes.",
      B: "Errada. Polimorfismo permite tratar objetos diferentes por uma mesma interface.",
      C: "Correta. Encapsulamento protege o estado interno e controla o acesso pelos métodos.",
      D: "Errada. Abstração é focar no essencial; o ato de esconder o estado é encapsulamento.",
      E: "Errada. Composição é ter objetos de outras classes como partes."
    },
    pegadinha: "Abstração e encapsulamento parecem iguais. Encapsulamento é 'esconder o estado'; abstração é 'modelar o essencial'.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-LW-002",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "Java",
    enunciado: "Em Java, o bytecode gerado pela compilação é executado pela:",
    alternativas: {
      A: "JVM",
      B: "JDK",
      C: "JRE",
      D: "CLR",
      E: "V8"
    },
    correta: "A",
    comentarios: {
      A: "Correta. A JVM (Java Virtual Machine) executa o bytecode.",
      B: "Errada. O JDK é o kit de desenvolvimento (compilador + ferramentas).",
      C: "Errada. O JRE é o ambiente de execução, que inclui a JVM e bibliotecas.",
      D: "Errada. CLR é o runtime do .NET.",
      E: "Errada. V8 é o motor JavaScript do Chrome/Node."
    },
    pegadinha: "JDK contém o JRE, que contém a JVM. Quem executa o bytecode é a JVM.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-LW-003",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "Java",
    enunciado: "Em Java, para concatenar strings repetidamente dentro de um laço, a prática recomendada é usar:",
    alternativas: {
      A: "String com o operador +",
      B: "StringBuilder",
      C: "int",
      D: "ArrayList",
      E: "Scanner"
    },
    correta: "B",
    comentarios: {
      A: "Errada. String é imutável; o + cria novos objetos a cada concatenação.",
      B: "Correta. StringBuilder é mutável e evita a criação excessiva de objetos.",
      C: "Errada. int é tipo numérico.",
      D: "Errada. ArrayList é coleção, não otimização de concatenação.",
      E: "Errada. Scanner é para leitura de entrada."
    },
    pegadinha: "A banca explora o custo do String imutável em laços.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-LW-004",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "PHP",
    enunciado: "Em PHP, a forma recomendada de acessar banco de dados com prepared statements é por meio de:",
    alternativas: {
      A: "funções mysql_*",
      B: "PDO (ou mysqli)",
      C: "GD",
      D: "cURL",
      E: "SimpleXML"
    },
    correta: "B",
    comentarios: {
      A: "Errada. As funções mysql_* estão obsoletas e foram removidas.",
      B: "Correta. PDO (ou mysqli) suporta prepared statements e evita SQL injection.",
      C: "Errada. GD é biblioteca de imagens.",
      D: "Errada. cURL é para requisições HTTP.",
      E: "Errada. SimpleXML é para XML."
    },
    pegadinha: "Prepared statements são a defesa contra SQL injection; mysql_* é legado.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-LW-005",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "JavaScript",
    enunciado: "Em JavaScript moderno, a declaração que cria uma variável de escopo de bloco e que não permite reatribuição é:",
    alternativas: {
      A: "var",
      B: "let",
      C: "const",
      D: "function",
      E: "class"
    },
    correta: "C",
    comentarios: {
      A: "Errada. var tem escopo de função e permite reatribuição.",
      B: "Errada. let tem escopo de bloco, mas permite reatribuição.",
      C: "Correta. const tem escopo de bloco e não permite reatribuição (embora objetos possam ser mutados).",
      D: "Errada. function declara função.",
      E: "Errada. class declara classe."
    },
    pegadinha: "const não torna o objeto imutável: impede reatribuir a variável, mas o conteúdo pode mudar.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-LW-006",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "JavaScript assíncrono",
    enunciado: "Em JavaScript, async/await é utilizado para:",
    alternativas: {
      A: "criar threads no navegador",
      B: "trabalhar com código assíncrono de forma mais legível, com base em Promises",
      C: "compilar TypeScript",
      D: "manipular o DOM",
      E: "definir estilos CSS"
    },
    correta: "B",
    comentarios: {
      A: "Errada. JavaScript não cria threads dessa forma; o modelo é baseado em event loop.",
      B: "Correta. async/await é açúcar sintático sobre Promises, tornando o código assíncrono mais legível.",
      C: "Errada. Compilação de TypeScript é feita pelo tsc.",
      D: "Errada. DOM é manipulado por APIs específicas.",
      E: "Errada. Estilos são definidos em CSS."
    },
    pegadinha: "async/await não é paralelismo: é syntactical sugar sobre Promises.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-LW-007",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "Node.js",
    enunciado: "Uma característica do Node.js é:",
    alternativas: {
      A: "execução single-thread com event loop e I/O não bloqueante",
      B: "multithreading com uma thread por requisição",
      C: "executar apenas no navegador",
      D: "não suportar JavaScript",
      E: "ser um banco de dados relacional"
    },
    correta: "A",
    comentarios: {
      A: "Correta. O Node executa JavaScript em uma thread principal com event loop e I/O assíncrono.",
      B: "Errada. O modelo não é uma thread por requisição.",
      C: "Errada. Node roda no servidor (fora do navegador).",
      D: "Errada. Node executa JavaScript.",
      E: "Errada. Node é runtime, não banco de dados."
    },
    pegadinha: "Node usa um pool interno para algumas operações, mas o JavaScript roda em uma thread com event loop.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-LW-008",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "HTML5",
    enunciado: "Qual elemento HTML5 é mais adequado para representar o conteúdo principal da página?",
    alternativas: {
      A: "<div>",
      B: "<main>",
      C: "<span>",
      D: "<table>",
      E: "<font>"
    },
    correta: "B",
    comentarios: {
      A: "Errada. <div> é um contêiner genérico, sem significado semântico.",
      B: "Correta. <main> indica o conteúdo principal do documento.",
      C: "Errada. <span> é um contêiner inline genérico.",
      D: "Errada. <table> é para dados tabulares.",
      E: "Errada. <font> é obsoleto."
    },
    pegadinha: "HTML5 semântico: header, nav, main, section, article, aside, footer.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-LW-009",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "CSS",
    enunciado: "No modelo de caixa do CSS, a propriedade que adiciona espaço interno entre o conteúdo e a borda é:",
    alternativas: {
      A: "margin",
      B: "padding",
      C: "border",
      D: "outline",
      E: "gap"
    },
    correta: "B",
    comentarios: {
      A: "Errada. margin é o espaço externo, entre a borda e os outros elementos.",
      B: "Correta. padding é o espaço interno, entre o conteúdo e a borda.",
      C: "Errada. border é a borda em si.",
      D: "Errada. outline é uma linha externa à borda.",
      E: "Errada. gap é o espaçamento em flex/grid."
    },
    pegadinha: "Padding = dentro; margin = fora. A banca troca.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-LW-010",
    area: "especifica",
    bloco: "Linguagens e Web",
    tema: "CSS responsivo",
    enunciado: "Para aplicar estilos diferentes conforme o tamanho da tela, utiliza-se:",
    alternativas: {
      A: "@media",
      B: "@import",
      C: "@keyframes",
      D: "@font-face",
      E: "@supports"
    },
    correta: "A",
    comentarios: {
      A: "Correta. @media define media queries para diferentes tamanhos/telas.",
      B: "Errada. @import importa folhas de estilo.",
      C: "Errada. @keyframes define animações.",
      D: "Errada. @font-face carrega fontes.",
      E: "Errada. @supports testa suporte a propriedades CSS."
    },
    pegadinha: "Responsividade = media queries (@media), não @supports.",
    fonte: "autoral",
    dificuldade: "facil"
  },

  {
    id: "TI-AG-001",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Manifesto Ágil",
    enunciado: "Entre os valores do Manifesto Ágil, está:",
    alternativas: {
      A: "processos e ferramentas mais que indivíduos e interações",
      B: "indivíduos e interações mais que processos e ferramentas",
      C: "documentação abrangente mais que software funcionando",
      D: "negociação de contratos mais que colaboração com o cliente",
      E: "seguir o plano mais que responder a mudanças"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O Manifesto valoriza indivíduos e interações acima de processos e ferramentas.",
      B: "Correta. É um dos quatro valores do Manifesto Ágil.",
      C: "Errada. O valor é software funcionando acima de documentação abrangente.",
      D: "Errada. O valor é colaboração com o cliente acima de negociação de contratos.",
      E: "Errada. O valor é responder a mudanças acima de seguir o plano."
    },
    pegadinha: "A banca inverte os quatro valores. Decore na ordem: indivíduos, software, cliente, mudanças.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-AG-002",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Scrum — papéis",
    enunciado: "No Scrum, o responsável por maximizar o valor do produto e gerenciar o Product Backlog é o:",
    alternativas: {
      A: "Scrum Master",
      B: "Product Owner",
      C: "Development Team",
      D: "Stakeholder",
      E: "Gerente de Projetos"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O Scrum Master facilita o processo e remove impedimentos.",
      B: "Correta. O Product Owner é o dono do produto e do Product Backlog.",
      C: "Errada. O Development Team constrói o incremento.",
      D: "Errada. Stakeholders são partes interessadas, não um papel do Scrum.",
      E: "Errada. Gerente de Projetos não é papel previsto no Scrum."
    },
    pegadinha: "Product Owner = valor/backlog; Scrum Master = processo; time = entrega.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-AG-003",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Scrum — eventos",
    enunciado: "O evento do Scrum cujo objetivo é inspecionar o incremento e adaptar o Product Backlog é a:",
    alternativas: {
      A: "Sprint Planning",
      B: "Daily Scrum",
      C: "Sprint Review",
      D: "Sprint Retrospective",
      E: "Refinamento do Backlog"
    },
    correta: "C",
    comentarios: {
      A: "Errada. A Planning define o que será feito na Sprint.",
      B: "Errada. A Daily é uma sincronização diária do time.",
      C: "Correta. A Review inspeciona o incremento com os stakeholders e alimenta o backlog.",
      D: "Errada. A Retrospective melhora o processo do time, não o produto.",
      E: "Errada. Refinamento é atividade contínua, não um evento formal da Sprint."
    },
    pegadinha: "Review = produto/incremento; Retrospective = processo. A banca troca.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-AG-004",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Scrum — artefatos",
    enunciado: "O artefato que contém a lista priorizada de tudo o que pode ser feito no produto é o:",
    alternativas: {
      A: "Sprint Backlog",
      B: "Product Backlog",
      C: "Incremento",
      D: "Definition of Done",
      E: "Gráfico burndown"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O Sprint Backlog é o recorte da Sprint.",
      B: "Correta. O Product Backlog é a lista única e priorizada de itens do produto.",
      C: "Errada. Incremento é o resultado do trabalho da Sprint.",
      D: "Errada. Definition of Done é um critério de qualidade.",
      E: "Errada. Burndown é uma ferramenta de acompanhamento."
    },
    pegadinha: "Product Backlog (produto) x Sprint Backlog (Sprint). A banca troca.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-AG-005",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Kanban",
    enunciado: "O limite de WIP (Work in Progress) no Kanban serve para:",
    alternativas: {
      A: "aumentar o número de tarefas simultâneas",
      B: "limitar o trabalho em andamento e melhorar o fluxo",
      C: "definir o prazo final do projeto",
      D: "substituir o papel do Scrum Master",
      E: "medir o custo do projeto"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O WIP limita, não aumenta, o trabalho simultâneo.",
      B: "Correta. Limitar o WIP reduz a sobrecarga e melhora o fluxo de entrega.",
      C: "Errada. Kanban não define prazo por si só.",
      D: "Errada. Kanban não tem Scrum Master.",
      E: "Errada. Custo não é o foco do WIP."
    },
    pegadinha: "WIP é um teto, não uma meta. Limitar é o ponto.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-AG-006",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Histórias de usuário",
    enunciado: "Uma história de usuário bem escrita costuma seguir o formato:",
    alternativas: {
      A: "\"Como [papel], quero [funcionalidade], para [benefício]\"",
      B: "\"O sistema deve [requisito] em [prazo]\"",
      C: "\"Se [condição], então [ação]\"",
      D: "\"Dado [contexto], quando [evento], então [resultado]\"",
      E: "\"A tarefa [X] deve ser feita até [data]\""
    },
    correta: "A",
    comentarios: {
      A: "Correta. O formato clássico é papel, funcionalidade e benefício.",
      B: "Errada. É um formato de requisito tradicional, não de história.",
      C: "Errada. É uma regra condicional, não uma história.",
      D: "Errada. Esse é o formato Gherkin/BDD, usado em critérios de aceitação.",
      E: "Errada. Isso é uma tarefa, não uma história de usuário."
    },
    pegadinha: "História = papel/funcionalidade/benefício. Gherkin (Dado/Quando/Então) é critério de aceitação.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-AG-007",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Backlog",
    enunciado: "O refinamento do backlog (backlog grooming) consiste em:",
    alternativas: {
      A: "excluir itens antigos do backlog",
      B: "detalhar, estimar e priorizar itens do backlog com o time",
      C: "trocar o Product Owner",
      D: "encerrar a Sprint antecipadamente",
      E: "medir a velocidade da equipe"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Refinar não é só excluir; é preparar os itens.",
      B: "Correta. O refinamento deixa os itens prontos para a Sprint.",
      C: "Errada. Refinamento não troca papéis.",
      D: "Errada. Não encerra a Sprint.",
      E: "Errada. Velocidade é medida separadamente."
    },
    pegadinha: "Refinamento = preparar itens; Planning = selecionar itens para a Sprint.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-AG-008",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Git",
    enunciado: "Em Git, uma branch é:",
    alternativas: {
      A: "uma cópia completa do repositório",
      B: "uma linha independente de desenvolvimento que permite isolar mudanças",
      C: "um backup automático na nuvem",
      D: "um comando de merge",
      E: "um tipo de commit"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Branch não é uma cópia completa; é um ponteiro para commits.",
      B: "Correta. A branch isola o trabalho e permite integrar depois.",
      C: "Errada. Backup é outro conceito.",
      D: "Errada. Merge é o comando de integração.",
      E: "Errada. Commit é um registro de mudança."
    },
    pegadinha: "Branch é um ponteiro leve, não uma cópia do repositório.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-AG-009",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "Git",
    enunciado: "O comando git merge serve para:",
    alternativas: {
      A: "criar um repositório",
      B: "integrar o histórico de uma branch em outra",
      C: "desfazer um commit",
      D: "enviar alterações ao repositório remoto",
      E: "listar as branches"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Criar repositório é git init.",
      B: "Correta. O merge integra históricos de branches.",
      C: "Errada. Desfazer commit é git revert/reset.",
      D: "Errada. Enviar é git push.",
      E: "Errada. Listar é git branch."
    },
    pegadinha: "merge integra; push envia; pull traz. A banca troca.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-AG-010",
    area: "especifica",
    bloco: "Ágil e DevOps",
    tema: "CI/CD",
    enunciado: "Integração contínua (CI) consiste em:",
    alternativas: {
      A: "implantar em produção a cada commit, sem testes",
      B: "integrar frequentemente o código em um repositório comum e validar com build e testes automatizados",
      C: "fazer deploy manual uma vez por mês",
      D: "manter branches isoladas por meses",
      E: "substituir os testes por revisão manual"
    },
    correta: "B",
    comentarios: {
      A: "Errada. CI não é deploy sem testes; isso seria uma prática ruim.",
      B: "Correta. CI integra e valida o código continuamente.",
      C: "Errada. Deploy manual mensal é o oposto.",
      D: "Errada. Branches longas dificultam a integração.",
      E: "Errada. Revisão manual não substitui testes automatizados."
    },
    pegadinha: "CI = integrar/testar; CD = entregar/implantar. A banca mistura.",
    fonte: "autoral",
    dificuldade: "facil"
  },

  {
    id: "TI-QS-001",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "Tipos de teste",
    enunciado: "Um teste que verifica uma única função ou classe, de forma isolada, é chamado de:",
    alternativas: {
      A: "teste de integração",
      B: "teste unitário",
      C: "teste funcional",
      D: "teste de regressão",
      E: "teste de aceitação"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Integração testa a interação entre componentes.",
      B: "Correta. O teste unitário isola a menor unidade de código.",
      C: "Errada. Funcional valida o comportamento do sistema.",
      D: "Errada. Regressão garante que mudanças não quebraram o que funcionava.",
      E: "Errada. Aceitação valida com o usuário/cliente."
    },
    pegadinha: "Unitário = unidade isolada; integração = partes juntas; funcional = comportamento.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-QS-002",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "TDD",
    enunciado: "No TDD (Test-Driven Development), o ciclo é:",
    alternativas: {
      A: "escrever o código e, depois, o teste",
      B: "escrever o teste que falha, implementar o código e refatorar",
      C: "documentar, implementar e testar",
      D: "testar apenas em produção",
      E: "revisar o código sem testes"
    },
    correta: "B",
    comentarios: {
      A: "Errada. No TDD, o teste vem antes.",
      B: "Correta. É o ciclo red-green-refactor.",
      C: "Errada. Não é o ciclo do TDD.",
      D: "Errada. Testar em produção é risco, não TDD.",
      E: "Errada. Revisão não substitui testes."
    },
    pegadinha: "TDD = teste primeiro. Red (falha) → Green (passa) → Refactor.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-QS-003",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "Caixa branca x preta",
    enunciado: "O teste de caixa branca caracteriza-se por:",
    alternativas: {
      A: "considerar apenas entradas e saídas, sem ver o código",
      B: "analisar a estrutura interna do código e os caminhos de execução",
      C: "ser feito apenas pelo usuário final",
      D: "dispensar casos de teste",
      E: "ser exclusivo de testes de aceitação"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Isso descreve caixa preta.",
      B: "Correta. Caixa branca olha a estrutura e os caminhos internos.",
      C: "Errada. O usuário final faz aceitação, não caixa branca.",
      D: "Errada. Casos de teste são essenciais.",
      E: "Errada. Aceitação é outra categoria."
    },
    pegadinha: "Caixa branca = código visível; caixa preta = só entradas/saídas.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-QS-004",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "Revisão de código",
    enunciado: "O principal objetivo da revisão de código (code review) é:",
    alternativas: {
      A: "aumentar o número de linhas de código",
      B: "identificar defeitos e melhorar a qualidade antes da integração",
      C: "substituir os testes automatizados",
      D: "medir a produtividade individual",
      E: "alterar os requisitos do produto"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Quantidade de linhas não é qualidade.",
      B: "Correta. A revisão encontra defeitos e melhora o código antes do merge.",
      C: "Errada. Revisão complementa, não substitui, testes.",
      D: "Errada. Não é ferramenta de produtividade individual.",
      E: "Errada. Requisitos são tratados em outra etapa."
    },
    pegadinha: "Code review não é teste nem métrica de produtividade.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-QS-005",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "OWASP — SQL Injection",
    enunciado: "A forma mais eficaz de prevenir SQL injection é:",
    alternativas: {
      A: "concatenar strings na consulta",
      B: "usar prepared statements com parâmetros",
      C: "esconder o código-fonte",
      D: "usar apenas HTTPS",
      E: "limitar o tamanho da senha"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Concatenar é justamente o que permite a injeção.",
      B: "Correta. Prepared statements separam código e dados.",
      C: "Errada. Esconder o código não impede a injeção.",
      D: "Errada. HTTPS protege o transporte, não a consulta.",
      E: "Errada. Tamanho de senha não tem relação."
    },
    pegadinha: "HTTPS não impede SQL injection. A defesa é parametrizar a consulta.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-QS-006",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "OWASP — XSS",
    enunciado: "O XSS (Cross-Site Scripting) ocorre quando:",
    alternativas: {
      A: "o atacante injeta script malicioso que é executado no navegador de outro usuário",
      B: "o banco de dados é apagado",
      C: "a conexão é criptografada",
      D: "o servidor fica offline",
      E: "o usuário esquece a senha"
    },
    correta: "A",
    comentarios: {
      A: "Correta. O XSS executa script no contexto da página, no navegador da vítima.",
      B: "Errada. Apagar banco é outro tipo de ataque.",
      C: "Errada. Criptografia é proteção, não ataque.",
      D: "Errada. Indisponibilidade é negação de serviço.",
      E: "Errada. Isso é problema de credencial."
    },
    pegadinha: "XSS = script no navegador; SQL injection = comando no banco.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-QS-007",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "OWASP — CSRF",
    enunciado: "O CSRF (Cross-Site Request Forgery) é mitigado principalmente com:",
    alternativas: {
      A: "tokens anti-CSRF e validação de origem",
      B: "compressão gzip",
      C: "cache de CDN",
      D: "minificação de JavaScript",
      E: "uso de HTTP em vez de HTTPS"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Tokens e validação de origem impedem requisições forjadas.",
      B: "Errada. Compressão não tem relação com CSRF.",
      C: "Errada. Cache não protege contra CSRF.",
      D: "Errada. Minificação é otimização, não segurança.",
      E: "Errada. HTTP piora a segurança."
    },
    pegadinha: "CSRF explora a sessão do usuário; o token prova que a requisição é legítima.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-QS-008",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "Autenticação x autorização",
    enunciado: "A diferença entre autenticação e autorização é:",
    alternativas: {
      A: "autenticação verifica quem é o usuário; autorização define o que ele pode fazer",
      B: "são sinônimos",
      C: "autorização verifica a identidade; autenticação define permissões",
      D: "ambas tratam apenas de criptografia",
      E: "autenticação é feita só por biometria"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Autenticar = provar identidade; autorizar = conceder acesso.",
      B: "Errada. São conceitos distintos.",
      C: "Errada. Inverte os conceitos.",
      D: "Errada. Criptografia é uma ferramenta, não a definição.",
      E: "Errada. Há vários fatores de autenticação."
    },
    pegadinha: "401 = não autenticado; 403 = autenticado sem autorização. A mesma lógica.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-QS-009",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "LGPD",
    enunciado: "Segundo a LGPD, o tratamento de dados pessoais deve ter:",
    alternativas: {
      A: "base legal e finalidade específica",
      B: "consentimento em todos os casos, sem exceção",
      C: "armazenamento eterno",
      D: "compartilhamento irrestrito",
      E: "dispensa de medidas de segurança"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Todo tratamento precisa de base legal e finalidade.",
      B: "Errada. O consentimento é apenas uma das bases legais.",
      C: "Errada. A LGPD prevê eliminação e minimização.",
      D: "Errada. Compartilhamento é restrito.",
      E: "Errada. Segurança é obrigação."
    },
    pegadinha: "Consentimento não é a única base legal. A banca costuma dizer que é.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-QS-010",
    area: "especifica",
    bloco: "Qualidade e Segurança",
    tema: "Princípio do menor privilégio",
    enunciado: "O princípio do menor privilégio determina que:",
    alternativas: {
      A: "todos os usuários devem ser administradores",
      B: "cada usuário deve ter apenas as permissões necessárias para sua função",
      C: "as senhas devem ser compartilhadas",
      D: "o acesso deve ser irrestrito",
      E: "a autenticação é opcional"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Isso viola o princípio.",
      B: "Correta. Conceder o mínimo necessário reduz o impacto de falhas.",
      C: "Errada. Compartilhar senha é má prática.",
      D: "Errada. Acesso irrestrito é o oposto.",
      E: "Errada. Autenticação é essencial."
    },
    pegadinha: "Menor privilégio = mínimo necessário, não 'todos admin'.",
    fonte: "autoral",
    dificuldade: "facil"
  },

  {
    id: "TI-SU-001",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "ITIL — incidente x problema",
    enunciado: "No ITIL, a diferença entre incidente e problema é:",
    alternativas: {
      A: "incidente é a causa raiz; problema é o sintoma",
      B: "incidente é uma interrupção ou redução não planejada do serviço; problema é a causa raiz de incidentes",
      C: "são sinônimos",
      D: "problema é sempre mais grave que incidente",
      E: "incidente só existe em hardware"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Inverte os conceitos.",
      B: "Correta. Incidente é o evento; problema é a causa raiz.",
      C: "Errada. São conceitos distintos no ITIL.",
      D: "Errada. Gravidade não define a diferença.",
      E: "Errada. Incidente pode ocorrer em software, rede, processo etc."
    },
    pegadinha: "Incidente = sintoma; problema = causa. A banca inverte.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-SU-002",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "Gestão de mudanças",
    enunciado: "O objetivo do gerenciamento de mudanças é:",
    alternativas: {
      A: "impedir qualquer alteração no ambiente",
      B: "controlar mudanças de forma planejada, avaliando risco e impacto",
      C: "aumentar o número de mudanças por mês",
      D: "substituir o service desk",
      E: "reduzir o SLA"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O objetivo não é impedir, mas controlar.",
      B: "Correta. A mudança é avaliada, aprovada e planejada.",
      C: "Errada. Volume não é o objetivo.",
      D: "Errada. São processos diferentes.",
      E: "Errada. Não tem relação com reduzir SLA."
    },
    pegadinha: "Gestão de mudanças não proíbe mudanças: ela reduz risco.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-SU-003",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "SLA",
    enunciado: "Um SLA (Acordo de Nível de Serviço) define:",
    alternativas: {
      A: "o contrato de trabalho da equipe",
      B: "os níveis de serviço acordados entre provedor e cliente, com métricas e responsabilidades",
      C: "o código-fonte do sistema",
      D: "a arquitetura do banco de dados",
      E: "o plano de marketing"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Isso é contrato de trabalho.",
      B: "Correta. O SLA formaliza níveis, métricas e responsabilidades.",
      C: "Errada. Código não é SLA.",
      D: "Errada. Arquitetura é outra coisa.",
      E: "Errada. Marketing não é SLA."
    },
    pegadinha: "SLA é com o cliente; OLA é interno entre equipes.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-SU-004",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "OLA",
    enunciado: "Um OLA (Operational Level Agreement) é:",
    alternativas: {
      A: "um acordo interno entre equipes de TI para suportar o SLA",
      B: "um contrato com o cliente final",
      C: "uma lei de proteção de dados",
      D: "um tipo de incidente",
      E: "um relatório financeiro"
    },
    correta: "A",
    comentarios: {
      A: "Correta. O OLA é interno e sustenta o cumprimento do SLA.",
      B: "Errada. O contrato com o cliente é o SLA.",
      C: "Errada. Lei de dados é LGPD.",
      D: "Errada. Não é incidente.",
      E: "Errada. Não é relatório financeiro."
    },
    pegadinha: "SLA = externo; OLA = interno.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-SU-005",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "Métricas",
    enunciado: "O MTTR (Mean Time To Repair) mede:",
    alternativas: {
      A: "o tempo médio para restaurar o serviço após uma falha",
      B: "o tempo médio entre falhas",
      C: "a disponibilidade anual",
      D: "o custo da mudança",
      E: "o número de usuários atendidos"
    },
    correta: "A",
    comentarios: {
      A: "Correta. MTTR é o tempo médio de reparo/restauração.",
      B: "Errada. Tempo entre falhas é MTBF.",
      C: "Errada. Disponibilidade é outro cálculo.",
      D: "Errada. Custo não é MTTR.",
      E: "Errada. Usuários não é MTTR."
    },
    pegadinha: "MTTR = reparo; MTBF = entre falhas. A banca troca as siglas.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-SU-006",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "Disponibilidade",
    enunciado: "A disponibilidade de um serviço é calculada por:",
    alternativas: {
      A: "tempo em funcionamento dividido pelo tempo total planejado",
      B: "número de chamados dividido pelo número de usuários",
      C: "custo dividido pela receita",
      D: "linhas de código divididas por defeitos",
      E: "tempo de downtime dividido pelo tempo de uptime"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Disponibilidade = uptime / tempo total planejado.",
      B: "Errada. Isso mede chamados por usuário.",
      C: "Errada. Isso é indicador financeiro.",
      D: "Errada. Isso é métrica de código.",
      E: "Errada. A fórmula correta usa o tempo total, não o uptime no denominador."
    },
    pegadinha: "Disponibilidade = uptime / tempo total. Não é downtime / uptime.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-SU-007",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "Observabilidade",
    enunciado: "Qual conjunto representa os três pilares da observabilidade?",
    alternativas: {
      A: "logs, métricas e traces",
      B: "HTML, CSS e JavaScript",
      C: "TCP, UDP e ICMP",
      D: "backup, restore e archive",
      E: "usuário, senha e token"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Logs, métricas e traces são os três pilares.",
      B: "Errada. São tecnologias de front-end.",
      C: "Errada. São protocolos de rede.",
      D: "Errada. São rotinas de backup.",
      E: "Errada. São elementos de autenticação."
    },
    pegadinha: "Observabilidade = logs + métricas + traces.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-SU-008",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "Níveis de suporte",
    enunciado: "O nível 1 (N1) de suporte é tipicamente responsável por:",
    alternativas: {
      A: "desenvolvimento de novas funcionalidades",
      B: "atendimento inicial, triagem e resolução de chamados simples",
      C: "definição da arquitetura corporativa",
      D: "auditoria contábil",
      E: "contratação de fornecedores"
    },
    correta: "B",
    comentarios: {
      A: "Errada. Desenvolvimento é outra função.",
      B: "Correta. O N1 faz o primeiro atendimento e a triagem.",
      C: "Errada. Arquitetura é atividade especializada.",
      D: "Errada. Auditoria contábil não é suporte.",
      E: "Errada. Contratação é compras/gestão."
    },
    pegadinha: "N1 resolve o simples e escala; N2/N3 aprofundam.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-SU-009",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "Prioridade de incidentes",
    enunciado: "Na gestão de incidentes, a prioridade costuma ser definida por:",
    alternativas: {
      A: "impacto x urgência",
      B: "ordem alfabética do solicitante",
      C: "nome do analista",
      D: "custo do chamado",
      E: "número de linhas de código"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Prioridade = impacto x urgência (matriz de priorização).",
      B: "Errada. Não é critério técnico.",
      C: "Errada. Não é critério técnico.",
      D: "Errada. Custo não define prioridade operacional.",
      E: "Errada. Não tem relação."
    },
    pegadinha: "Prioridade não é 'quem grita mais': é impacto x urgência.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-SU-010",
    area: "especifica",
    bloco: "Sustentação e Gestão de TI",
    tema: "Homologação",
    enunciado: "A homologação de uma solução de TI consiste em:",
    alternativas: {
      A: "validar que a solução atende aos requisitos e está apta a entrar em produção",
      B: "comprar licenças de software",
      C: "contratar a equipe de desenvolvimento",
      D: "apagar os dados de teste",
      E: "aumentar a capacidade do servidor"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Homologar é validar requisitos e aprovar a solução.",
      B: "Errada. Licenças são aquisição.",
      C: "Errada. Contratação é RH.",
      D: "Errada. Apagar dados não é homologar.",
      E: "Errada. Escalar servidor é infraestrutura."
    },
    pegadinha: "Homologação = aceite formal; não é deploy nem compra.",
    fonte: "autoral",
    dificuldade: "facil"
  },

  {
    id: "TI-INST-001",
    area: "institucional",
    bloco: "Institucional",
    tema: "Serviços sociais autônomos",
    enunciado: "Nos termos da Lei nº 11.080/2004, a ABDI é:",
    alternativas: {
      A: "autarquia federal de regime especial",
      B: "empresa pública de economia mista",
      C: "serviço social autônomo, pessoa jurídica de direito privado sem fins lucrativos, de interesse coletivo e de utilidade pública",
      D: "fundação pública de direito público",
      E: "organização social de interesse público"
    },
    correta: "C",
    comentarios: {
      A: "Errada. Autarquia é entidade de direito público, com regime próprio; a ABDI é de direito privado.",
      B: "Errada. Empresa pública integra a Administração Indireta e tem capital público; não é o caso.",
      C: "Correta. É a definição do art. 1º, § 1º, da Lei nº 11.080/2004.",
      D: "Errada. Fundação pública é outra figura, de direito público.",
      E: "Errada. Organização social é qualificação de entidade privada sem fins lucrativos, mas não é a natureza da ABDI."
    },
    pegadinha: "Serviço social autônomo não é autarquia. A banca troca as naturezas jurídicas.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-INST-002",
    area: "institucional",
    bloco: "Institucional",
    tema: "Finalidade da ABDI",
    enunciado: "A finalidade da ABDI, conforme a Lei nº 11.080/2004 (com a redação da Lei nº 14.440/2022), é promover a execução de políticas de:",
    alternativas: {
      A: "desenvolvimento industrial, inovação, transformação digital e difusão de tecnologia",
      B: "saúde pública e assistência social",
      C: "educação básica e formação de professores",
      D: "segurança pública e defesa nacional",
      E: "turismo e comércio varejista"
    },
    correta: "A",
    comentarios: {
      A: "Correta. É a redação atual do art. 1º da Lei nº 11.080/2004, dada pela Lei nº 14.440/2022.",
      B: "Errada. Saúde e assistência não estão na finalidade da ABDI.",
      C: "Errada. Educação não é a finalidade institucional da Agência.",
      D: "Errada. Segurança e defesa são de outros órgãos.",
      E: "Errada. Turismo e varejo não integram a finalidade legal."
    },
    pegadinha: "A Lei 14.440/2022 incluiu inovação, transformação digital e difusão de tecnologia na finalidade.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-INST-003",
    area: "institucional",
    bloco: "Institucional",
    tema: "Criação da ABDI",
    enunciado: "A ABDI foi:",
    alternativas: {
      A: "criada diretamente por decreto presidencial, sem lei autorizativa",
      B: "autorizada pela Lei nº 11.080/2004 e instituída pelo Decreto nº 5.352/2005",
      C: "criada por emenda constitucional",
      D: "instituída por resolução do Conselho Deliberativo",
      E: "criada por portaria do ministério supervisor"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O decreto não cria a entidade; ele a institui com base em autorização legal.",
      B: "Correta. A lei autorizou e o decreto instituiu o serviço social autônomo.",
      C: "Errada. Não há emenda constitucional de criação.",
      D: "Errada. O Conselho Deliberativo não cria a ABDI.",
      E: "Errada. Portaria ministerial não cria serviço social autônomo."
    },
    pegadinha: "Lei autoriza; decreto institui. A banca troca os instrumentos.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-INST-004",
    area: "institucional",
    bloco: "Institucional",
    tema: "Pessoal da ABDI",
    enunciado: "O regime jurídico do pessoal da ABDI é:",
    alternativas: {
      A: "estatutário, próprio de servidor público",
      B: "celetista (CLT), com autonomia da Diretoria Executiva para contratação e administração",
      C: "comissionado, sem vínculo permanente",
      D: "temporário, sem necessidade de edital",
      E: "militar"
    },
    correta: "B",
    comentarios: {
      A: "Errada. O pessoal não é regido pelo estatuto dos servidores públicos.",
      B: "Correta. O contrato de gestão assegura autonomia para contratação sob CLT (art. 11, § 1º).",
      C: "Errada. Não é regime de comissão.",
      D: "Errada. A seleção é precedida de edital publicado no DOU (art. 11, § 2º).",
      E: "Errada. Não há regime militar."
    },
    pegadinha: "A autonomia é para contratar sob CLT, mas a seleção exige edital no DOU.",
    fonte: "autoral",
    dificuldade: "media"
  },

  {
    id: "TI-INST-005",
    area: "institucional",
    bloco: "Institucional",
    tema: "Órgãos de direção",
    enunciado: "São órgãos de direção da ABDI:",
    alternativas: {
      A: "Conselho Deliberativo, Conselho Fiscal e Diretoria Executiva",
      B: "Assembleia Geral, Conselho de Administração e Diretoria",
      C: "Conselho Deliberativo e Conselho de Ética",
      D: "Presidência, ministério supervisor e Tribunal de Contas da União",
      E: "Ouvidoria, Auditoria e Corregedoria"
    },
    correta: "A",
    comentarios: {
      A: "Correta. É o art. 2º da Lei nº 11.080/2004 e o art. 6º do Estatuto.",
      B: "Errada. Estrutura típica de sociedade anônima, não da ABDI.",
      C: "Errada. O Conselho de Ética não é órgão de direção previsto.",
      D: "Errada. Ministério e TCU são órgãos externos de supervisão/controle.",
      E: "Errada. Ouvidoria, auditoria e corregedoria não são órgãos de direção."
    },
    pegadinha: "A ABDI tem três órgãos: CD, CF e DIREX.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-INST-006",
    area: "institucional",
    bloco: "Institucional",
    tema: "Conselho Deliberativo",
    enunciado: "O Conselho Deliberativo da ABDI é composto por:",
    alternativas: {
      A: "15 conselheiros, sendo 8 representantes do Poder Executivo e 7 de entidades privadas",
      B: "3 conselheiros, sendo 2 do Executivo e 1 da sociedade civil",
      C: "15 conselheiros, todos do Poder Executivo",
      D: "7 conselheiros, todos de entidades privadas",
      E: "5 conselheiros, sendo 3 do Executivo e 2 da sociedade civil"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 2º, II, e art. 3º da Lei nº 11.080/2004; art. 5º do Decreto nº 5.352/2005.",
      B: "Errada. Essa é a composição do Conselho Fiscal.",
      C: "Errada. Há representantes de entidades privadas.",
      D: "Errada. Há representantes do Poder Executivo.",
      E: "Errada. O número e a composição não correspondem à lei."
    },
    pegadinha: "CD = 15 (8 governo + 7 privadas); CF = 3 (2 governo + 1 sociedade civil).",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-INST-007",
    area: "institucional",
    bloco: "Institucional",
    tema: "Diretoria Executiva",
    enunciado: "A Diretoria Executiva da ABDI é composta por:",
    alternativas: {
      A: "1 Presidente e 2 Diretores, escolhidos e nomeados pelo Presidente da República, com mandato de 4 anos",
      B: "3 Diretores eleitos pelo Conselho Deliberativo, com mandato de 2 anos",
      C: "1 Presidente e 4 Diretores, com mandato de 2 anos",
      D: "5 membros indicados pelas entidades privadas",
      E: "1 Presidente e 2 Diretores, com mandato de 2 anos, vedada a recondução"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 2º, I, e art. 6º da Lei nº 11.080/2004; art. 9º do Decreto nº 5.352/2005.",
      B: "Errada. Não são eleitos pelo CD nem têm mandato de 2 anos.",
      C: "Errada. São 2 Diretores, não 4.",
      D: "Errada. Não são indicados pelas entidades privadas.",
      E: "Errada. O mandato é de 4 anos."
    },
    pegadinha: "DIREX: 3 membros, 4 anos, nomeados pelo Presidente da República.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-INST-008",
    area: "institucional",
    bloco: "Institucional",
    tema: "Controle externo",
    enunciado: "Em relação à ABDI, compete ao Tribunal de Contas da União:",
    alternativas: {
      A: "fiscalizar a execução do contrato de gestão e determinar a adoção de medidas para corrigir falhas ou irregularidades",
      B: "nomear o Presidente da ABDI",
      C: "aprovar o Estatuto Social",
      D: "fixar a remuneração dos empregados",
      E: "celebrar o contrato de gestão"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 14 da Lei nº 11.080/2004.",
      B: "Errada. A nomeação é do Presidente da República.",
      C: "Errada. O Estatuto é aprovado pelo Conselho Deliberativo.",
      D: "Errada. A remuneração é fixada conforme o contrato de gestão e a Diretoria.",
      E: "Errada. O contrato de gestão é celebrado com o ministério supervisor."
    },
    pegadinha: "TCU fiscaliza o contrato de gestão; não nomeia nem aprova estatuto.",
    fonte: "autoral",
    dificuldade: "media"
  },

  {
    id: "TI-INST-009",
    area: "institucional",
    bloco: "Institucional",
    tema: "Licitações — princípios",
    enunciado: "O Regulamento de Licitações e Contratos da ABDI estabelece que as contratações serão processadas e julgadas em conformidade com os princípios da:",
    alternativas: {
      A: "legalidade, impessoalidade, moralidade, igualdade, publicidade e eficiência",
      B: "livre concorrência e lucratividade",
      C: "sigilosidade e discricionariedade",
      D: "hierarquia e unidade de comando",
      E: "informalidade e celeridade, sem publicidade"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 2º do Regulamento de Licitações e Contratos.",
      B: "Errada. Lucratividade não é princípio da licitação.",
      C: "Errada. Publicidade é princípio, não sigilo.",
      D: "Errada. Não são os princípios do regime licitatório.",
      E: "Errada. A publicidade é exigida."
    },
    pegadinha: "A banca troca 'eficiência' por 'lucratividade' e 'publicidade' por 'sigilo'.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-INST-010",
    area: "institucional",
    bloco: "Institucional",
    tema: "Licitações — modalidades",
    enunciado: "São modalidades de licitação previstas no Regulamento da ABDI:",
    alternativas: {
      A: "concorrência, convite, concurso, leilão e pregão",
      B: "tomada de preços, convite e concurso",
      C: "apenas pregão e concorrência",
      D: "dispensa e inexigibilidade",
      E: "contrato, convênio e acordo"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 6º do Regulamento.",
      B: "Errada. Tomada de preços não está na lista.",
      C: "Errada. Há outras modalidades.",
      D: "Errada. Dispensa e inexigibilidade são hipóteses de não licitar, não modalidades.",
      E: "Errada. Contrato, convênio e acordo são instrumentos, não modalidades."
    },
    pegadinha: "Dispensa e inexigibilidade não são modalidades. A banca mistura.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-INST-011",
    area: "institucional",
    bloco: "Institucional",
    tema: "Dispensa x inexigibilidade",
    enunciado: "A diferença entre dispensa e inexigibilidade de licitação é que:",
    alternativas: {
      A: "na dispensa há competição possível, mas a lei autoriza a não licitar; na inexigibilidade a competição é inviável",
      B: "são sinônimos",
      C: "na dispensa a competição é inviável; na inexigibilidade há competição possível",
      D: "ambas dependem de autorização do TCU",
      E: "ambas são modalidades de licitação"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Na dispensa a competição é possível, mas a lei dispensa; na inexigibilidade ela é inviável.",
      B: "Errada. São institutos distintos.",
      C: "Errada. Inverte os conceitos.",
      D: "Errada. Não dependem de autorização do TCU.",
      E: "Errada. Não são modalidades."
    },
    pegadinha: "Dispensa = competição possível, lei autoriza; inexigibilidade = competição inviável.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-INST-012",
    area: "institucional",
    bloco: "Institucional",
    tema: "Licitações — habilitação",
    enunciado: "A habilitação do licitante no Regulamento da ABDI compreende, entre outras, as seguintes dimensões:",
    alternativas: {
      A: "jurídica, técnica, econômico-financeira e regularidade fiscal",
      B: "apenas jurídica e técnica",
      C: "apenas financeira",
      D: "política, ideológica e social",
      E: "comercial e publicitária"
    },
    correta: "A",
    comentarios: {
      A: "Correta. São as dimensões previstas no capítulo de habilitação.",
      B: "Errada. Faltam as dimensões econômico-financeira e fiscal.",
      C: "Errada. A habilitação não se limita à financeira.",
      D: "Errada. Não são dimensões de habilitação.",
      E: "Errada. Não são dimensões de habilitação."
    },
    pegadinha: "Habilitação: jurídica, técnica, econômico-financeira e regularidade fiscal.",
    fonte: "autoral",
    dificuldade: "media"
  },

  {
    id: "TI-INST-013",
    area: "institucional",
    bloco: "Institucional",
    tema: "Convênios — conceito",
    enunciado: "Nos termos do Regulamento de Convênios da ABDI, o convênio é instrumento para:",
    alternativas: {
      A: "execução de projetos ou ações de interesse recíproco, em regime de mútua cooperação, com transferência de recursos",
      B: "compra de bens pela ABDI",
      C: "contratação de obras públicas",
      D: "aplicação de sanção administrativa",
      E: "alienação de bens"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 1º do Regulamento de Convênios.",
      B: "Errada. Compra é contratação, não convênio.",
      C: "Errada. Obra pública é objeto de licitação/contrato.",
      D: "Errada. Sanção é medida punitiva.",
      E: "Errada. Alienação é venda de bens."
    },
    pegadinha: "Convênio = mútua cooperação + interesse recíproco + transferência de recursos.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-INST-014",
    area: "institucional",
    bloco: "Institucional",
    tema: "Convênios — plano de trabalho",
    enunciado: "O plano de trabalho do convênio deve conter, entre outros elementos:",
    alternativas: {
      A: "objeto, metas, etapas de execução, custos, cronograma de desembolso e contrapartidas",
      B: "apenas o valor total",
      C: "apenas o nome do convenente",
      D: "apenas o prazo de vigência",
      E: "apenas a logomarca"
    },
    correta: "A",
    comentarios: {
      A: "Correta. É a definição de plano de trabalho no Regulamento.",
      B: "Errada. O valor é só um dos elementos.",
      C: "Errada. O plano é bem mais completo.",
      D: "Errada. O prazo é um elemento, não o único.",
      E: "Errada. Logomarca não é elemento do plano."
    },
    pegadinha: "Plano de trabalho = objeto, metas, etapas, custos, cronograma e contrapartidas.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-INST-015",
    area: "institucional",
    bloco: "Institucional",
    tema: "Convênios — vedação",
    enunciado: "É vedada a celebração de convênio com proponente:",
    alternativas: {
      A: "inadimplente com obrigações pactuadas com a ABDI em instrumento anterior",
      B: "que tenha sede em outro estado",
      C: "que seja pessoa jurídica sem fins lucrativos",
      D: "que apresente contrapartida",
      E: "que tenha plano de trabalho"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 5º do Regulamento.",
      B: "Errada. A sede não impede a celebração.",
      C: "Errada. Entidades sem fins lucrativos podem celebrar.",
      D: "Errada. A contrapartida é prevista, não vedada.",
      E: "Errada. O plano de trabalho é exigido."
    },
    pegadinha: "Inadimplência com a ABDI impede novo convênio.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-INST-016",
    area: "institucional",
    bloco: "Institucional",
    tema: "Convênios — prestação de contas",
    enunciado: "A prestação de contas do convênio é responsabilidade:",
    alternativas: {
      A: "do convenente/executor, nos prazos e na forma definidos no regulamento e no plano de trabalho",
      B: "apenas do interveniente",
      C: "apenas do patrocinado",
      D: "do Tribunal de Contas da União, diretamente",
      E: "da ABDI, exclusivamente"
    },
    correta: "A",
    comentarios: {
      A: "Correta. O convenente/executor responde pela execução e pela prestação de contas.",
      B: "Errada. O interveniente não é o responsável principal.",
      C: "Errada. O patrocinado tem outra posição.",
      D: "Errada. O TCU faz controle externo, não a prestação de contas do convênio.",
      E: "Errada. A ABDI é a concedente, não a executora."
    },
    pegadinha: "Quem executa presta contas: convenente/executor.",
    fonte: "autoral",
    dificuldade: "media"
  },

  {
    id: "TI-INST-017",
    area: "institucional",
    bloco: "Institucional",
    tema: "Ética — aplicabilidade",
    enunciado: "O Regulamento de Ética e Conduta da ABDI aplica-se a:",
    alternativas: {
      A: "conselheiros, dirigentes, empregados, estagiários, menores aprendizes e prestadores de serviços",
      B: "apenas aos empregados celetistas",
      C: "apenas aos membros do Conselho Deliberativo",
      D: "apenas aos fornecedores",
      E: "apenas à Diretoria Executiva"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 2º do Regulamento de Ética e Conduta.",
      B: "Errada. O alcance é maior.",
      C: "Errada. Não se limita aos conselheiros.",
      D: "Errada. Fornecedores são abrangidos por exigência contratual, mas não só eles.",
      E: "Errada. Não se limita à DIREX."
    },
    pegadinha: "O regulamento alcança conselheiros, dirigentes, empregados, estagiários, aprendizes e prestadores.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-INST-018",
    area: "institucional",
    bloco: "Institucional",
    tema: "Ética — brindes e presentes",
    enunciado: "Segundo o Regulamento de Ética e Conduta da ABDI, o colaborador pode receber:",
    alternativas: {
      A: "brindes promocionais sem valor comercial, como material de escritório e camisetas",
      B: "qualquer presente de valor elevado, desde que não haja contrapartida",
      C: "dinheiro em espécie",
      D: "viagens e hospedagens de fornecedores",
      E: "qualquer vantagem, desde que comunicada ao superior"
    },
    correta: "A",
    comentarios: {
      A: "Correta. O art. 15 admite brindes promocionais sem valor comercial.",
      B: "Errada. Presentes de valor elevado são vedados.",
      C: "Errada. Dinheiro em espécie é vedado.",
      D: "Errada. Viagens e hospedagens de fornecedores não são brindes promocionais.",
      E: "Errada. Comunicar não torna qualquer vantagem lícita."
    },
    pegadinha: "Só brinde promocional sem valor comercial. A banca tenta liberar 'presentes' maiores.",
    fonte: "autoral",
    dificuldade: "media"
  },
  {
    id: "TI-INST-019",
    area: "institucional",
    bloco: "Institucional",
    tema: "Ética — conflito de interesses",
    enunciado: "Ao identificar situação que possa caracterizar conflito de interesses, o colaborador deve:",
    alternativas: {
      A: "comunicar ao superior hierárquico",
      B: "resolver sozinho, sem comunicar",
      C: "aceitar a vantagem, se for pequena",
      D: "comunicar apenas ao fornecedor",
      E: "aguardar a manifestação do Tribunal de Contas da União"
    },
    correta: "A",
    comentarios: {
      A: "Correta. É dever previsto no Regulamento de Ética.",
      B: "Errada. A situação deve ser comunicada.",
      C: "Errada. A vantagem não se torna lícita por ser pequena.",
      D: "Errada. O fornecedor não é o canal adequado.",
      E: "Errada. O TCU não atua nesse fluxo interno."
    },
    pegadinha: "Conflito de interesses se comunica ao superior hierárquico.",
    fonte: "autoral",
    dificuldade: "facil"
  },
  {
    id: "TI-INST-020",
    area: "institucional",
    bloco: "Institucional",
    tema: "Ética — doações e patrocínios",
    enunciado: "Segundo o Regulamento de Ética e Conduta, as doações e contribuições de patrocínio devem:",
    alternativas: {
      A: "seguir regulamento próprio, para garantir a lisura das ações e o uso do recurso público",
      B: "ser aceitas livremente, sem regra",
      C: "ser feitas apenas por conselheiros",
      D: "ser vedadas em qualquer hipótese",
      E: "ser aprovadas apenas pelo fornecedor"
    },
    correta: "A",
    comentarios: {
      A: "Correta. Art. 11 do Regulamento de Ética.",
      B: "Errada. Há regulamento próprio.",
      C: "Errada. Não é restrição a conselheiros.",
      D: "Errada. Não são vedadas em absoluto.",
      E: "Errada. O fornecedor não aprova."
    },
    pegadinha: "Doações e patrocínios seguem regulamento próprio.",
    fonte: "autoral",
    dificuldade: "facil"
  }
];
