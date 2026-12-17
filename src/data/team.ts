/**
 * ATENÇÃO: Pr. Alenio e Pra. Fernanda são os dirigentes reais da instituição,
 * e Dona Marlene e Delvan são os fundadores históricos de 1985.
 * Os demais membros listados em `teamGroups` são dados ilustrativos temporários
 * criados para estruturar a página /equipe até o envio dos nomes e cargos oficiais.
 */

export interface FounderMember {
  name: string;
  role: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  area: string;
  bio: string;
  initials: string;
  isLeadership?: boolean;
  photoUrl?: string;
}

export interface TeamGroup {
  id: string;
  title: string;
  subtitle: string;
  badgeColor: "coral" | "blue" | "green";
  members: TeamMember[];
}

export const founders: FounderMember[] = [
  {
    name: "Dona Marlene",
    role: "Cofundadora (1985)",
    description:
      "Sensibilizada com a realidade de crianças em situação de abandono no país, uniu fé, acolhimento materno e coragem para abrir as portas do Recanto Cristo Vivo.",
  },
  {
    name: "Delvan",
    role: "Cofundador (1985)",
    description:
      "Ao lado de sua mãe, Dona Marlene, estruturou os primeiros passos da obra em Valparaíso de Goiás, lançando as bases do serviço social que atravessa gerações.",
  },
];

export const teamGroups: TeamGroup[] = [
  {
    id: "diretoria",
    title: "Diretoria & Coordenação Institucional",
    subtitle:
      "Responsáveis pela governança da OSC, articulação com conselhos (CMDCA e CMAS) e condução da missão.",
    badgeColor: "blue",
    members: [
      {
        id: "pr-alenio",
        name: "Pr. Alenio",
        role: "Presidente e Coordenação Geral",
        area: "Diretoria Executiva",
        bio: "Conduz a gestão institucional do Recanto Cristo Vivo, o relacionamento comunitário e a manutenção da rede de parceiros e mantenedores.",
        initials: "PA",
        isLeadership: true,
      },
      {
        id: "pra-fernanda",
        name: "Pra. Fernanda",
        role: "Coordenação Institucional e Acolhimento Familiar",
        area: "Diretoria & Cuidado Social",
        bio: "Acompanha de perto o acolhimento diário das crianças, a escuta das famílias atendidas e as ações sociais do Recanto da Comunidade.",
        initials: "PF",
        isLeadership: true,
      },
      {
        id: "carlos-mendes",
        name: "Carlos Eduardo Mendes",
        role: "Vice-Presidente Estatutário",
        area: "Governança (Ilustrativo)",
        bio: "Apoia o planejamento anual, as parcerias institucionais e a representatividade da entidade junto a órgãos públicos e empresas.",
        initials: "CM",
      },
      {
        id: "helena-costa",
        name: "Helena Ribeiro Costa",
        role: "Tesouraria e Gestão Financeira",
        area: "Prestação de Contas (Ilustrativo)",
        bio: "Organiza a execução orçamentária, o controle de doações, certidões e demonstrativos financeiros da organização.",
        initials: "HC",
      },
      {
        id: "marcos-alves",
        name: "Marcos Vinícius Alves",
        role: "Conselho Fiscal",
        area: "Auditoria Interna (Ilustrativo)",
        bio: "Acompanha a conformidade contábil e a aplicação integral dos recursos nos projetos socioassistenciais.",
        initials: "MA",
      },
    ],
  },
  {
    id: "equipe-tecnica",
    title: "Equipe Técnica Socioassistencial & Pedagógica (SCFV)",
    subtitle:
      "Profissionais dedicados ao Serviço de Convivência e Fortalecimento de Vínculos, em articulação com CRAS e CREAS.",
    badgeColor: "coral",
    members: [
      {
        id: "juliana-santos",
        name: "Juliana Ferreira Santos",
        role: "Assistente Social • Articulação SUAS / CRAS / CREAS",
        area: "Serviço Social (Ilustrativo)",
        bio: "Realiza a acolhida sociofamiliar, estudos de caso e o fluxo contínuo de encaminhamentos com a rede SUAS do município.",
        initials: "JS",
      },
      {
        id: "beatriz-souza",
        name: "Beatriz Almeida Souza",
        role: "Psicóloga Social • Fortalecimento de Vínculos",
        area: "Psicologia (Ilustrativo)",
        bio: "Conduz escutas acolhedoras, rodas de conversa e ações preventivas voltadas à proteção emocional das crianças e famílias.",
        initials: "BS",
      },
      {
        id: "camila-lima",
        name: "Camila Rodrigues Lima",
        role: "Coordenadora Pedagógica",
        area: "Educação no Contraturno (Ilustrativo)",
        bio: "Planeja o acompanhamento escolar, as oficinas de leitura, alfabetização e as atividades de desenvolvimento cognitivo.",
        initials: "CL",
      },
      {
        id: "patricia-gomes",
        name: "Patrícia Gomes",
        role: "Orientadora Social do Contraturno",
        area: "SCFV (Ilustrativo)",
        bio: "Acompanha as turmas diárias em dinâmicas de convivência, cidadania, valores cristãos e integração em grupo.",
        initials: "PG",
      },
    ],
  },
  {
    id: "educadores-esportes",
    title: "Educadores Sociais, Esportes & Cultura",
    subtitle:
      "Oficineiros que promovem disciplina, saúde, autoestima e inclusão no campo, no tatame e nas artes.",
    badgeColor: "green",
    members: [
      {
        id: "rafael-nascimento",
        name: "Rafael Nascimento",
        role: "Educador Esportivo de Futebol e Recreação",
        area: "Esportes (Ilustrativo)",
        bio: "Coordena a escolinha de futebol no campo do Recanto e jogos cooperativos voltados à convivência e espírito de equipe.",
        initials: "RN",
      },
      {
        id: "lucas-martins",
        name: "Lucas Martins",
        role: "Instrutor de Karatê e Jiu-Jitsu",
        area: "Artes Marciais (Ilustrativo)",
        bio: "Ensina respeito, autocontrole, concentração e postura cidadã por meio das artes marciais no contraturno.",
        initials: "LM",
      },
      {
        id: "andre-oliveira",
        name: "André Oliveira",
        role: "Oficineiro de Capoeira e Expressão Cultural",
        area: "Cultura & Movimento (Ilustrativo)",
        bio: "Integra música, ritmo e expressão corporal em rodas de capoeira abertas para crianças e adolescentes.",
        initials: "AO",
      },
    ],
  },
  {
    id: "nutricao-apoio",
    title: "Nutrição, Cozinha & Apoio Operacional",
    subtitle:
      "Cuidado diário no preparo de mais de 10.000 refeições mensais e manutenção de um espaço limpo e seguro.",
    badgeColor: "coral",
    members: [
      {
        id: "maria-gracas",
        name: "Maria das Graças",
        role: "Responsável pela Cozinha e Alimentação Diária",
        area: "Nutrição & Refeitório (Ilustrativo)",
        bio: "Lidera o preparo diário do café da manhã, almoço e lanche da tarde servidos com carinho e higiene no refeitório.",
        initials: "MG",
      },
      {
        id: "sonia-vieira",
        name: "Sônia Aparecida Vieira",
        role: "Auxiliar de Refeitório e Nutrição",
        area: "Cozinha (Ilustrativo)",
        bio: "Apoia o porcionamento, a organização das refeições e a higienização dos alimentos para todas as turmas.",
        initials: "SV",
      },
      {
        id: "jose-silva",
        name: "José Roberto Silva",
        role: "Manutenção, Logística e Patrimônio",
        area: "Infraestrutura (Ilustrativo)",
        bio: "Zela pelas salas, campo, parquinho e pelo recebimento e triagem de alimentos, roupas e cestas básicas.",
        initials: "JS",
      },
    ],
  },
];
