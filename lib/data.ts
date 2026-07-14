export const CONCURSO = {
  orgao: "SEDUC-PA — Secretaria de Estado de Educação do Pará",
  banca: "FGV",
  vagas: 2000,
  detalheVagas: "1.785 professores · 21 especialistas em educação · demais para o setor administrativo (nível médio e superior)",
  // Previsão divulgada na imprensa: edital em agosto. Ajustável na tela "Edital".
  previsaoEdital: "2026-08-01",
  fonte: "https://www.oliberal.com/colunas/concurso-seduc-para-a-hora-de-comecar-e-agora-1.1142451",
};

export type Topico = { id: string; nome: string };
export type Disciplina = {
  id: string;
  nome: string;
  grupo: "Básicos" | "Pedagógicos" | "Específicos";
  prioridade: 1 | 2 | 3; // 1 = maior peso na fase pré-edital
  topicos: Topico[];
};

/**
 * Conteúdo pré-edital: base recorrente da FGV em concursos de educação e
 * dos últimos certames da SEDUC-PA. Revisar quando o edital sair — a tela
 * "Edital" permite substituir esta trilha pelo conteúdo programático oficial.
 */
export const TRILHA: Disciplina[] = [
  {
    id: "pedagogicos",
    nome: "Conhecimentos Pedagógicos",
    grupo: "Pedagógicos",
    prioridade: 1,
    topicos: [
      { id: "ped-ldb", nome: "LDB (Lei 9.394/96) — estrutura e princípios" },
      { id: "ped-ldb2", nome: "LDB — educação básica, níveis e modalidades" },
      { id: "ped-didatica", nome: "Didática: planejamento, método e mediação" },
      { id: "ped-avaliacao", nome: "Avaliação da aprendizagem: diagnóstica, formativa, somativa" },
      { id: "ped-planejamento", nome: "Planejamento educacional e projeto político-pedagógico" },
      { id: "ped-politicas", nome: "Políticas públicas de educação (PNE, FUNDEB, SAEB/IDEB)" },
      { id: "ped-curriculo", nome: "Currículo e BNCC: competências e habilidades" },
      { id: "ped-teorias", nome: "Teorias da aprendizagem: Piaget, Vygotsky, Wallon, Freire" },
      { id: "ped-inclusiva", nome: "Educação inclusiva e Educação Especial" },
      { id: "ped-gestao", nome: "Gestão democrática e conselhos escolares" },
    ],
  },
  {
    id: "legislacao",
    nome: "Legislação Educacional",
    grupo: "Básicos",
    prioridade: 1,
    topicos: [
      { id: "leg-cf", nome: "CF/88 — arts. 205 a 214 (Educação)" },
      { id: "leg-eca", nome: "ECA (Lei 8.069/90) — direito à educação e proteção" },
      { id: "leg-pne", nome: "PNE (Lei 13.005/14) — metas e estratégias" },
      { id: "leg-bncc", nome: "BNCC — estrutura e etapas" },
      { id: "leg-fundeb", nome: "FUNDEB — financiamento e valorização do magistério" },
      { id: "leg-pee-pa", nome: "Plano Estadual de Educação do Pará" },
      { id: "leg-magisterio-pa", nome: "Estatuto do Magistério / RJU do Estado do Pará" },
    ],
  },
  {
    id: "portugues",
    nome: "Língua Portuguesa",
    grupo: "Básicos",
    prioridade: 1,
    topicos: [
      { id: "pt-interpretacao", nome: "Compreensão e interpretação de textos" },
      { id: "pt-coesao", nome: "Coesão e coerência textual" },
      { id: "pt-morfo", nome: "Classes de palavras e morfologia" },
      { id: "pt-sintaxe", nome: "Sintaxe: período composto, regência, concordância" },
      { id: "pt-crase", nome: "Crase e pontuação" },
      { id: "pt-semantica", nome: "Semântica: sentido literal, figurado, ambiguidade" },
      { id: "pt-reescrita", nome: "Reescrita de frases (clássico FGV)" },
    ],
  },
  {
    id: "raciocinio",
    nome: "Raciocínio Lógico-Matemático",
    grupo: "Básicos",
    prioridade: 2,
    topicos: [
      { id: "rl-proposicoes", nome: "Proposições, conectivos e tabelas-verdade" },
      { id: "rl-equivalencias", nome: "Equivalências e negações" },
      { id: "rl-argumentos", nome: "Argumentos válidos e falácias" },
      { id: "rl-sequencias", nome: "Sequências e raciocínio sequencial" },
      { id: "rl-porcentagem", nome: "Porcentagem, razão e proporção" },
      { id: "rl-analise", nome: "Análise combinatória e probabilidade" },
    ],
  },
  {
    id: "atualidades",
    nome: "Realidade do Pará e Atualidades",
    grupo: "Básicos",
    prioridade: 3,
    topicos: [
      { id: "at-pa-geo", nome: "Geografia e história do Pará" },
      { id: "at-pa-educ", nome: "Indicadores educacionais do Pará" },
      { id: "at-amazonia", nome: "Amazônia: meio ambiente e atualidades" },
    ],
  },
  {
    id: "informatica",
    nome: "Noções de Informática",
    grupo: "Básicos",
    prioridade: 3,
    topicos: [
      { id: "inf-office", nome: "Editor de texto e planilhas" },
      { id: "inf-internet", nome: "Internet, navegadores e e-mail" },
      { id: "inf-seguranca", nome: "Segurança da informação e backup" },
    ],
  },
  {
    id: "especificos",
    nome: "Conhecimentos Específicos (sua disciplina)",
    grupo: "Específicos",
    prioridade: 1,
    topicos: [
      { id: "esp-def", nome: "Definir a disciplina-alvo (Matemática, Português, História…)" },
      { id: "esp-bncc", nome: "Mapear os objetos de conhecimento da BNCC da sua área" },
      { id: "esp-base", nome: "Revisar a base do ensino fundamental da sua área" },
      { id: "esp-medio", nome: "Revisar a base do ensino médio da sua área" },
      { id: "esp-metodologia", nome: "Metodologia de ensino específica da área" },
    ],
  },
];

export type Questao = {
  id: string;
  disciplina: string;
  enunciado: string;
  alternativas: string[];
  correta: number;
  comentario: string;
};

/** Sementes no estilo FGV. Amplie pela tela de Questões (as suas ficam salvas no navegador). */
export const QUESTOES: Questao[] = [
  {
    id: "q1",
    disciplina: "Conhecimentos Pedagógicos",
    enunciado:
      "Segundo a LDB (Lei 9.394/96), a educação básica é composta por quais etapas?",
    alternativas: [
      "Educação infantil, ensino fundamental e ensino médio",
      "Ensino fundamental, ensino médio e ensino superior",
      "Educação infantil, ensino fundamental e educação de jovens e adultos",
      "Creche, pré-escola e ensino fundamental",
    ],
    correta: 0,
    comentario:
      "Art. 21, I da LDB: a educação básica é formada pela educação infantil, ensino fundamental e ensino médio. O ensino superior é o outro nível da educação escolar (art. 21, II).",
  },
  {
    id: "q2",
    disciplina: "Conhecimentos Pedagógicos",
    enunciado:
      "A avaliação que ocorre durante o processo de ensino, com a função de reorientar o trabalho do professor e a aprendizagem do aluno, é a avaliação:",
    alternativas: ["Somativa", "Formativa", "Classificatória", "Certificativa"],
    correta: 1,
    comentario:
      "A avaliação formativa acompanha o processo e realimenta a prática pedagógica. A somativa ocorre ao final, com função classificatória/certificativa.",
  },
  {
    id: "q3",
    disciplina: "Legislação Educacional",
    enunciado:
      "De acordo com a CF/88, o ensino obrigatório e gratuito abrange a faixa etária de:",
    alternativas: ["4 a 17 anos", "6 a 14 anos", "0 a 17 anos", "6 a 17 anos"],
    correta: 0,
    comentario:
      "Art. 208, I da CF/88 (redação da EC 59/2009): educação básica obrigatória e gratuita dos 4 aos 17 anos de idade.",
  },
  {
    id: "q4",
    disciplina: "Língua Portuguesa",
    enunciado:
      "Assinale a reescrita que mantém o sentido de: “Embora estudasse pouco, foi aprovado.”",
    alternativas: [
      "Estudou pouco, portanto foi aprovado.",
      "Foi aprovado, apesar de estudar pouco.",
      "Como estudou pouco, foi aprovado.",
      "Estudou pouco para que fosse aprovado.",
    ],
    correta: 1,
    comentario:
      "“Embora” é conjunção concessiva; equivale a “apesar de”. As demais trocam concessão por causa ou finalidade.",
  },
  {
    id: "q5",
    disciplina: "Raciocínio Lógico-Matemático",
    enunciado: "A negação de “Todo professor é concursado” é:",
    alternativas: [
      "Nenhum professor é concursado",
      "Algum professor não é concursado",
      "Todo professor não é concursado",
      "Algum professor é concursado",
    ],
    correta: 1,
    comentario:
      "A negação de uma proposição universal afirmativa é uma particular negativa: “existe ao menos um professor que não é concursado”.",
  },
];

export const INTERVALOS_REVISAO = [1, 7, 30] as const;
