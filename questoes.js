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
  }
];
