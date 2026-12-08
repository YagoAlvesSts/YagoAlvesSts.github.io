// Todo o texto do site mora aqui. Os componentes só desenham.

export const pessoa = {
  nome: ["Yago", "Alves"],
  local: "Brasília, DF",
  papel: "Engenheiro de software fullstack.",
  destaque: "IA do refinamento à produção.",
  lead: "Transformo processos lentos e manuais em sistemas que rodam sozinhos, medem o que entregam e aguentam produção.",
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
};

export const grupos: { titulo: string; itens: Numero[] }[] = [
  {
    titulo: "Hoje · Contabilizei · 8 meses",
    itens: [
      { tag: "IA em produção", valor: "Multiagente *no ar*", texto: "Coloquei em produção um sistema multiagente de IA, do pipeline ao deploy e aos acessos na nuvem.", largura: 3, destaque: true },
      { tag: "Modernização", valor: "Robôs *unificados*", texto: "Robôs legados migrados para uma plataforma única, com CI/CD e qualidade de código padronizados.", largura: 3 },
      { tag: "Segurança", valor: "Chamadas *autenticadas*", texto: "Entre serviços, o que permitiu desligar rotas que não precisavam ser públicas.", largura: 3 },
      { tag: "Engenharia por especificação", valor: "Specs *e ADRs*", texto: "Especificações, decisões de arquitetura e runbooks de deploy, rollout, rollback e monitoramento.", largura: 3 },
    ],
  },
  {
    titulo: "Antes · EY e Nagro",
    itens: [
      { tag: "Análise tributária", valor: "2 dias *→* 10 min", texto: "Aplicação usada por mais de 300 analistas.", largura: 3, destaque: true },
      { tag: "Documentos com IA", valor: "30 docs */* 25 min", texto: "Análise automática no lugar da conferência um a um.", largura: 3 },
      { tag: "Dados públicos", valor: "7 *→* 14", texto: "Estados cobertos pelos coletores.", largura: 2 },
      { tag: "Integração com bureau", valor: "2 h *→* 5 min", texto: "Inclusão de inadimplentes por API.", largura: 2 },
      { tag: "Suporte N3", valor: "5 *→* 3 dias", texto: "SLA reduzido com monitoramento.", largura: 2 },
    ],
  },
  {
    titulo: "Por conta própria · Finan",
    itens: [
      { tag: "Projeto pessoal", valor: "362 *testes* · 63 *entregas*", texto: "Um copiloto financeiro meu, no ar 24 horas por dia.", largura: 6, destaque: true },
    ],
  },
];

export const projetos = [
  {
    tag: "Finanças pessoais com IA",
    nome: "Finan",
    resumo: "Um copiloto financeiro que lê faturas e extratos, separa o que é de quem e diz se o mês fecha.",
    stack: ["Python", "GCP", "Telegram", "TDD"],
    pontos: [
      ["Mandar e confirmar:", "a fatura chega pelo Telegram, o bot mostra a prévia e não duplica nada."],
      ["Privacidade por padrão:", "os dados ficam só comigo."],
    ],
  },
  {
    tag: "Carreira com IA",
    nome: "Concierge Profissional",
    selo: "em construção",
    resumo: "Um assistente de carreira que monta o meu dossiê, lê o mercado e dá nota às oportunidades, com os motivos.",
    stack: ["Agentes", "Pesquisa", "Curadoria"],
    pontos: [
      ["Notas com motivos:", "filtros primeiro, depois a nota explicada."],
      ["Eu decido e envio:", "a IA prepara, a pessoa aprova."],
    ],
  },
];

export const trajetoria = [
  { quando: "2026 · hoje", onde: "Contabilizei", cargo: "Desenvolvedor Fullstack Pleno", marca: "multiagente de IA em produção" },
  { quando: "2023 · 2026", onde: "EY", cargo: "Analista de Desenvolvimento de Sistemas", marca: "2 dias → 10 min" },
  { quando: "2021 · 2023", onde: "Nagro", cargo: "Engenheiro de Sistemas", marca: "7 → 14 estados" },
  { quando: "2014 · 2022", onde: "Formação", cargo: "Ciência da Computação, Gestão Pública, Técnico em Informática", marca: "UFCAT · IESB · IF Goiano" },
];

export const sobre = {
  titulo: "Brasília, cerrado e código aberto.",
  paragrafos: [
    "Sou engenheiro de software fullstack, com força em APIs, automações com IA e no que liga o backend ao front. Gosto de problemas em que a IA precisa conviver com regras exatas, como dinheiro, documentos e dados públicos: ali, saber quando não usar um modelo vale tanto quanto saber usá-lo.",
    "Minha stack principal é Python, com bancos relacionais, Docker, CI/CD e nuvem; com IA no dia a dia, a linguagem não é barreira. Tenho formação em Ciência da Computação e em Gestão Pública.",
    "Fora do código: trilha, praia e dia de sol, música, literatura, moda e a cultura brasileira em todas as formas, das expressões regionais à arte contemporânea. Acredito em software livre.",
  ],
};
