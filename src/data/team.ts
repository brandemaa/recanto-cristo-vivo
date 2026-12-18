/**
 * Fundadores históricos (1985) e composição oficial da Diretoria e Conselhos
 * do Recanto Cristo Vivo.
 *
 * Todos os integrantes terão foto oficial. Quando cada arquivo for salvo em
 * `public/images/equipe/`, preencha o campo `photoUrl` correspondente
 * (ex.: photoUrl: "/images/equipe/alenio-silva-campos.jpg").
 * Enquanto estiver ausente/undefined, a página /equipe exibe um placeholder
 * institucional limpo sem gerar erros 404.
 */

export interface FounderMember {
  name: string;
  role: string;
  description: string;
}

export type CouncilCategory =
  | "Diretoria Executiva"
  | "Conselho Consultivo"
  | "Conselho Fiscal";

export interface CouncilMember {
  id: string;
  name: string;
  role: string;
  category: CouncilCategory;
  initials: string;
  /** Caminho esperado em `public/images/equipe/` quando a foto oficial for enviada. */
  expectedPhotoPath: string;
  photoUrl?: string;
}

export interface OperationalFront {
  id: string;
  title: string;
  description: string;
  accent: "coral" | "blue" | "green";
}

export const founders: FounderMember[] = [
  {
    name: "Dona Marlene",
    role: "Cofundadora (1985)",
    description:
      "Sensibilizada com a realidade de crianças em situação de abandono no país, uniu fé, acolhimento materno e coragem para abrir as portas do Recanto Cristo Vivo.",
  },
  {
    name: "Delvany",
    role: "Cofundador (1985)",
    description:
      "Ao lado de sua mãe, Dona Marlene, estruturou os primeiros passos da obra em Valparaíso de Goiás, lançando as bases do serviço social que atravessa gerações.",
  },
];

export const councilMembers: CouncilMember[] = [
  {
    id: "alenio-silva-campos",
    name: "Alenio Silva Campos",
    role: "Diretor Geral",
    category: "Diretoria Executiva",
    initials: "AC",
    expectedPhotoPath: "/images/equipe/alenio-silva-campos.jpg",
  },
  {
    id: "edilson-divino-do-nascimento",
    name: "Edilson Divino do Nascimento",
    role: "Diretor Executivo",
    category: "Diretoria Executiva",
    initials: "EN",
    expectedPhotoPath: "/images/equipe/edilson-divino-do-nascimento.jpg",
  },
  {
    id: "tiago-de-souza-lima-mendes",
    name: "Tiago de Souza Lima Mendes",
    role: "Secretário Executivo",
    category: "Diretoria Executiva",
    initials: "TM",
    expectedPhotoPath: "/images/equipe/tiago-de-souza-lima-mendes.jpg",
  },
  {
    id: "fernanda-cristina-rodrigues-dos-santos",
    name: "Fernanda Cristina Rodrigues dos Santos",
    role: "1ª Tesoureira",
    category: "Diretoria Executiva",
    initials: "FS",
    expectedPhotoPath: "/images/equipe/fernanda-cristina-rodrigues-dos-santos.jpg",
  },
  {
    id: "cleiton-geraldo-felipe",
    name: "Cleiton Geraldo Felipe",
    role: "2º Tesoureiro",
    category: "Diretoria Executiva",
    initials: "CF",
    expectedPhotoPath: "/images/equipe/cleiton-geraldo-felipe.jpg",
  },
  {
    id: "leandro-tavares-leles-ferreira",
    name: "Leandro Tavares Leles Ferreira",
    role: "Conselho Consultivo",
    category: "Conselho Consultivo",
    initials: "LF",
    expectedPhotoPath: "/images/equipe/leandro-tavares-leles-ferreira.jpg",
  },
  {
    id: "warlen-augusto",
    name: "Warlen Augusto",
    role: "Conselho Fiscal",
    category: "Conselho Fiscal",
    initials: "WA",
    expectedPhotoPath: "/images/equipe/warlen-augusto.jpg",
  },
  {
    id: "jose-de-souza-lima-junior",
    name: "José de Souza Lima Júnior",
    role: "Conselho Fiscal",
    category: "Conselho Fiscal",
    initials: "JJ",
    expectedPhotoPath: "/images/equipe/jose-de-souza-lima-junior.jpg",
  },
];

export const operationalFronts: OperationalFront[] = [
  {
    id: "servico-social-psicologia",
    title: "Serviço Social e Psicologia • SCFV/SUAS",
    description:
      "Acolhida sociofamiliar, escuta qualificada, fortalecimento de vínculos e articulação contínua com CRAS, CREAS e rede de proteção.",
    accent: "coral",
  },
  {
    id: "orientacao-pedagogica",
    title: "Orientação Pedagógica",
    description:
      "Acompanhamento escolar no contraturno, incentivo à leitura, apoio nas tarefas e oficinas educativas voltadas à cidadania.",
    accent: "blue",
  },
  {
    id: "esportes-cultura",
    title: "Esportes, Artes Marciais e Cultura",
    description:
      "Aulas e vivências de Futebol, Karatê, Jiu-Jitsu, Capoeira e recreação orientada promovendo disciplina, saúde e convivência.",
    accent: "green",
  },
  {
    id: "nutricao-apoio",
    title: "Nutrição, Cozinha e Apoio Operacional",
    description:
      "Preparo diário de café da manhã, almoço e lanche, além do cuidado com salas, pátio e logística das ações comunitárias.",
    accent: "coral",
  },
];
