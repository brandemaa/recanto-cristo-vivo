/**
 * Dados editáveis de articulação institucional (SUAS/Conselhos) e
 * financiadores, parceiros e apoiadores do Recanto Cristo Vivo.
 * Para exibir logos reais futuramente, basta salvar as imagens em
 * `public/images/parceiros/` e preencher o campo `logoUrl`.
 */

export interface InstitutionalNetworkItem {
  id: string;
  acronym: string;
  name: string;
  role: string;
}

export interface SupporterItem {
  id: string;
  name: string;
  category: string;
  description: string;
  logoUrl?: string;
}

export const institutionalNetwork: InstitutionalNetworkItem[] = [
  {
    id: "suas-cras-creas",
    acronym: "SUAS • CRAS / CREAS",
    name: "Sistema Único de Assistência Social",
    role: "Atuação integrada na rede de proteção básica e especial com execução do Serviço de Convivência e Fortalecimento de Vínculos (SCFV).",
  },
  {
    id: "cmdca",
    acronym: "CMDCA",
    name: "Conselho Municipal dos Direitos da Criança e do Adolescente",
    role: "Registro regularizado para atuação na defesa dos direitos infantojuvenis e habilitação para captação via Fundo da Infância e Adolescência (FIA).",
  },
  {
    id: "cmas",
    acronym: "CMAS",
    name: "Conselho Municipal de Assistência Social",
    role: "Inscrição ativa que certifica o atendimento socioassistencial contínuo e gratuito no contraturno escolar.",
  },
  {
    id: "mds-cebas-cneas",
    acronym: "CEBAS & CNEAS",
    name: "Ministério do Desenvolvimento e Assistência Social",
    role: "Entidade reconhecida com Certificado de Entidade Beneficente de Assistência Social (CEBAS) e Cadastro Nacional (CNEAS).",
  },
  {
    id: "utilidade-publica",
    acronym: "Utilidade Pública",
    name: "Esferas Municipal, Estadual e Federal",
    role: "Títulos oficiais de Utilidade Pública nas três esferas federativas que comprovam a relevância social e idoneidade da OSC.",
  },
];

export const supportersAndFunders: SupporterItem[] = [
  {
    id: "fia-cmdca",
    name: "Fundo da Infância e Adolescência (FIA / CMDCA)",
    category: "Financiamento Incentivado",
    description:
      "Projetos habilitados para receber destinações incentivadas de Imposto de Renda de empresas no Lucro Real (IRPJ) e pessoas físicas.",
  },
  {
    id: "empresas-financiadoras",
    name: "Empresas Parceiras & Incentivo Fiscal",
    category: "Investimento Social Corporativo",
    description:
      "Organizações que financiam oficinas, alimentação e estrutura por meio de incentivos fiscais ou patrocínio direto de projetos.",
  },
  {
    id: "comercio-local",
    name: "Comércio e Empreendedores da Região",
    category: "Apoio Comunitário",
    description:
      "Parceiros de Valparaíso de Goiás e entorno que contribuem com alimentos, materiais escolares, uniformes e suporte logístico.",
  },
  {
    id: "rede-voluntaria",
    name: "Profissionais Voluntários de Saúde e Educação",
    category: "Parceria Técnica",
    description:
      "Dentistas, assistentes sociais, educadores físicos, instrutores e palestrantes que atendem nossas crianças e famílias.",
  },
  {
    id: "igrejas-comunidade",
    name: "Igrejas e Mantenedores Recorrentes",
    category: "Sustentação Contínua",
    description:
      "Comunidades cristãs e pessoas físicas do programa Amigo da Criança que garantem previsibilidade ao longo de todo o ano.",
  },
];
