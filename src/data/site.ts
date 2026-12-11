// Todo o texto do site mora aqui. Os componentes só desenham.

export const pessoa = {
  nome: ["Yago", "Alves"],
  local: "Sobradinho, DF",
  modelo: "Remoto ou híbrido",
  anos: "Mais de 5 anos",
  stack: "Python, IA e nuvem",
  curriculo: "/curriculo.pdf",
  papel: "Engenheiro de software fullstack.",
  destaque: "IA do refinamento à produção.",
  lead: "Transformo processos lentos e manuais em sistemas que rodam sozinhos, medem o que entregam e se mantêm estáveis em produção.",
  email: "yagoadsantos@outlook.com",
  linkedin: "https://www.linkedin.com/in/yago-alves312",
  github: "https://github.com/YagoAlvesSts",
  palavras: ["Curioso", "Analítico", "Assertivo"],
};

export type Numero = {
  tag: string;
  valor: string; // partes entre *asteriscos* ficam na cor de destaque
  texto: string;
  largura: 2 | 3 | 6;
  destaque?: boolean;
  prova: string; // desenho do dado (Prova.astro)
};

export const grupos: { titulo: string; itens: Numero[] }[] = [
  {
    titulo: "Hoje · Contabilizei · 8 meses",
    itens: [
      { tag: "IA em produção", prova: "agentes", valor: "Multiagente *no ar*", texto: "Coloquei em produção um sistema multiagente de IA, do pipeline ao deploy e aos acessos na nuvem.", largura: 3, destaque: true },
      { tag: "Modernização", prova: "funil", valor: "Robôs *unificados*", texto: "Robôs legados migrados para uma plataforma única, com CI/CD e qualidade de código padronizados.", largura: 3 },
      { tag: "Segurança", prova: "cadeado", valor: "Chamadas *autenticadas*", texto: "Autenticação em todas as chamadas entre serviços e correção de vulnerabilidades, priorizando pelo risco real.", largura: 3 },
      { tag: "Engenharia por especificação", prova: "lista", valor: "Specs *e ADRs*", texto: "Especificações, decisões de arquitetura e runbooks de deploy, rollout, rollback e monitoramento.", largura: 3 },
    ],
  },
  {
    titulo: "Antes · EY e Nagro",
    itens: [
      { tag: "Análise tributária", prova: "barra:1", valor: "2 dias *→* 10 min", texto: "Aplicação usada por mais de 300 analistas.", largura: 3, destaque: true },
      { tag: "Documentos com IA", prova: "pontos:30", valor: "30 docs */* 25 min", texto: "Análise automática no lugar da conferência um a um.", largura: 3 },
      { tag: "Dados públicos", prova: "pontos:14:7", valor: "7 *→* 14", texto: "Estados cobertos pelos coletores.", largura: 2 },
      { tag: "Integração com bureau", prova: "barra:4.2", valor: "2 h *→* 5 min", texto: "Inclusão de inadimplentes por API.", largura: 2 },
      { tag: "Suporte N3", prova: "barra:60", valor: "5 *→* 3 dias", texto: "SLA reduzido com monitoramento.", largura: 2 },
    ],
  },
  {
    titulo: "Por conta própria · Finan",
    itens: [
      { tag: "Projeto pessoal", prova: "pontos:362", valor: "362 *testes* · 63 *entregas*", texto: "Um copiloto financeiro meu, no ar 24 horas por dia.", largura: 6, destaque: true },
    ],
  },
];

export const projetos = [
  {
    tag: "Finanças pessoais com IA",
    nome: "Finan",
    resumo: "Um copiloto financeiro que lê faturas e extratos, separa o que é de quem e diz se o mês fecha, e como fecha.",
    stack: ["Python", "GCP", "Telegram", "TDD"],
  },
  {
    tag: "Carreira com IA",
    nome: "Concierge Profissional",
    selo: "em construção",
    resumo: "Um assistente de carreira que monta o meu dossiê, lê o mercado de tecnologia e explica o que encontrou.",
    stack: ["Agentes", "Pesquisa", "Curadoria"],
  },
];

// Competências do currículo, agrupadas para quem lê rápido.
export const competencias: { grupo: string; curto: string; passos: string[]; itens: string[]; principal?: boolean }[] = [
  { grupo: "Stack principal", curto: "Stack principal", principal: true, passos: ["problema", "código", "no ar"], itens: ["Python", "FastAPI", "Flask", "PostgreSQL", "Docker", "GCP"] },
  { grupo: "IA", curto: "IA", passos: ["pergunta", "agentes", "resposta"], itens: ["LLMs", "RAG", "Sistemas multiagente", "Agentes conversacionais", "Engenharia de prompts", "Análise de documentos", "OpenSearch", "Desenvolvimento assistido por IA"] },
  { grupo: "Backend e arquitetura", curto: "Backend", passos: ["GET /pedido", "regra", "200 OK"], itens: ["APIs REST", "Microsserviços", "Eventos", "Clean Architecture", "Hexagonal", "SOLID", "Node.js", "Express"] },
  { grupo: "Nuvem e DevOps", curto: "Nuvem", passos: ["commit", "teste", "produção"], itens: ["GCP", "AWS", "Azure", "Kubernetes", "GitHub Actions", "GitLab CI/CD", "Jenkins", "Segredos e IAM"] },
  { grupo: "Qualidade e operação", curto: "Qualidade", passos: ["vermelho", "verde", "refatora"], itens: ["TDD", "Testes automatizados", "SonarQube", "Checkmarx", "OpenAPI", "Prometheus", "Datadog", "ADRs e runbooks"] },
  { grupo: "Dados e front", curto: "Dados e front", passos: ["SELECT", "API", "tela"], itens: ["SQL", "Bancos relacionais", "MongoDB", "React", "TypeScript", "JavaScript"] },
];

// Lugares por onde passei: o cartão abre ali mesmo em "mais sobre".
export const lugares = [
  {
    id: "contabilizei", quando: "2026 · hoje", onde: "Contabilizei", cargo: "Desenvolvedor Fullstack Pleno",
    resumo: "IA em produção e modernização das automações.",
    mais: [
      "Coloquei em produção um sistema multiagente de IA no GCP, do pipeline ao deploy e aos acessos.",
      "Migrei mais de uma dezena de robôs legados para uma plataforma única, com CI/CD e qualidade de código padronizados.",
      "Reescrevi um serviço usado por várias automações, sem interrupção, com rollout e rollback planejados.",
      "Autenticação em todas as chamadas entre serviços e correção de vulnerabilidades críticas e altas.",
      "Engenharia orientada a especificação: specs, ADRs e runbooks, com agentes de IA no ciclo de desenvolvimento.",
    ],
  },
  {
    id: "ey", quando: "2023 · 2026", onde: "EY", cargo: "Analista de Desenvolvimento de Sistemas",
    resumo: "Uma análise tributária de 2 dias para 10 minutos.",
    mais: [
      "Aplicação usada por mais de 300 analistas que reduziu uma análise tributária de 2 dias para 10 minutos.",
      "Agentes conversacionais ligados a fluxos internos, com busca em OpenSearch.",
      "Análise de documentos com IA: 30 documentos em menos de 25 minutos.",
      "Bot para Microsoft Teams e API corporativa de integração, em Clean Architecture e com testes.",
    ],
  },
  {
    id: "nagro", quando: "2021 · 2023", onde: "Nagro", cargo: "Engenheiro de Sistemas",
    resumo: "Dados públicos de 7 para 14 estados.",
    mais: [
      "Coletores de dados públicos (SEFAZ, IBAMA, protestos) ampliados de 7 para 14 estados.",
      "Integração com bureau de crédito por API: de 2 horas para 5 minutos.",
      "Suporte N3 com SLA de 5 para 3 dias, com monitoramento em Datadog.",
    ],
  },
  {
    id: "formacao", quando: "2014 · 2022", onde: "Formação", cargo: "Ciência da Computação, Gestão Pública e Técnico em Informática",
    resumo: "UFCAT · IESB · IF Goiano",
    mais: [
      "Bacharelado em Ciência da Computação, UFCAT, 2018 a 2022.",
      "Tecnologia em Gestão Pública, IESB, 2016 a 2017.",
      "Técnico em Informática, IF Goiano, 2014 a 2015.",
      "Inglês intermediário.",
    ],
  },
];

// Palavras-chave da janela que aparece ao passar por cima da empresa, no Sobre.
export const destaques: Record<string, string[]> = {
  contabilizei: ["IA multiagente", "GCP", "Modernização", "Segurança", "Specs e ADRs"],
  ey: ["Agentes de IA", "Análise de documentos", "FastAPI", "Microsoft Teams", "Clean Architecture"],
  nagro: ["Dados públicos", "APIs", "Eventos", "CI/CD", "Datadog"],
};

export const sobre = {
  titulo: "Brasília e cerrado.",
  // Frase com as empresas: cada nome abre a janela com os destaques.
  empresas: { antes: "Hoje estou na ", ids: ["contabilizei", "ey", "nagro"], depois: "." },
  paragrafos: [
    "Sou engenheiro de software fullstack, com força em APIs, automações com IA e no que liga o backend ao front. Gosto de problemas em que a IA precisa conviver com regras exatas, como dinheiro, documentos e dados públicos: ali, saber quando não usar um modelo vale tanto quanto saber usá-lo.",
    "Minha stack principal é Python, com bancos relacionais, Docker, CI/CD e nuvem. Tenho formação em Ciência da Computação e em Gestão Pública.",
    "Fora do código: trilha, praia e dia de sol, música, literatura e a cultura brasileira em todas as formas, das expressões regionais à arte contemporânea. Acredito em software livre.",
  ],
};
