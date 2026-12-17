export interface SponsorshipPlan {
  id: string;
  name: string;
  amount: number;
  dailyEquivalent: string;
  badge?: string;
  impact: string;
  /**
   * Cole aqui o link de assinatura recorrente do gateway (Asaas, Mercado Pago, PagSeguro etc.).
   * Enquanto estiver vazio, o botão abre o fluxo guiado por WhatsApp / PIX recorrente.
   */
  gatewayUrl: string;
}

export interface InstitutionalCredential {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export const siteConfig = {
  name: "Recanto Cristo Vivo",
  shortName: "Recanto Cristo Vivo",
  legalName: "Recanto Cristo Vivo",
  classification: "Organização da Sociedade Civil (OSC) • Rede Socioassistencial SUAS",
  tagline: "Dignidade e Amor",
  foundedYear: 1985,
  cnpj: "03.603.701/0001-03",
  leaders: {
    names: "Pr. Alenio e Pra. Fernanda",
    role: "Responsáveis pelo Recanto Cristo Vivo",
  },
  address: {
    street: "Rua Amazonas, Qd. 02, Lt. 03",
    neighborhood: "Chácaras Anhanguera C",
    nearbyNeighborhoods: "Morada Nobre, Jardim Oriente e Chácaras Anhanguera A e B",
    city: "Valparaíso de Goiás",
    state: "GO",
    full: "Rua Amazonas, Qd. 02, Lt. 03, Chácaras Anhanguera C — Valparaíso de Goiás - GO",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Amazonas+Qd+02+Lt+03+Chacara+Anhanguera+C+Valparaiso+de+Goias+GO",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Rua+Amazonas+Chacara+Anhanguera+C+Valparaiso+de+Goias+GO&output=embed",
  },
  credentials: [
    {
      id: "suas-scfv",
      badge: "SUAS • CRAS & CREAS",
      title: "Serviço de Convivência e Fortalecimento de Vínculos (SCFV)",
      description:
        "Desde 1985, o Recanto Cristo Vivo integra a rede de apoio do Sistema Único de Assistência Social (SUAS), atuando de forma articulada com o CRAS e o CREAS no atendimento socioassistencial no contraturno escolar.",
    },
    {
      id: "conselhos",
      badge: "CMDCA & CMAS",
      title: "Cadastro nos Conselhos de Direitos e Assistência",
      description:
        "Entidade regularmente inscrita nos órgãos competentes de defesa da infância e adolescência e da assistência social: CMDCA (Conselho Municipal dos Direitos da Criança e do Adolescente) e CMAS (Conselho Municipal de Assistência Social).",
    },
    {
      id: "utilidade-publica",
      badge: "Municipal • Estadual • Federal",
      title: "Títulos de Utilidade Pública nas 3 Esferas",
      description:
        "Possui reconhecimento oficial de Utilidade Pública Municipal, Estadual e Federal, atestando a relevância pública e a seriedade do serviço prestado à comunidade.",
    },
    {
      id: "cebas-cneas",
      badge: "Ministério • CEBAS & CNEAS",
      title: "Certificação Beneficente e Reconhecimento Nacional",
      description:
        "Reconhecida junto ao Ministério do Desenvolvimento e Assistência Social, contando com o CEBAS (Certificado de Entidade Beneficente de Assistência Social) e o CNEAS (Cadastro Nacional de Entidades de Assistência Social).",
    },
  ] satisfies InstitutionalCredential[],
  contact: {
    whatsappNumber: "5562999844541",
    whatsappDisplay: "(62) 99984-4541",
    phones: [
      { label: "WhatsApp / Celular", display: "(62) 99984-4541", href: "tel:+5562999844541" },
      { label: "Telefone Fixo", display: "(61) 3771-5888", href: "tel:+556137715888" },
      { label: "Atendimento", display: "(62) 98591-5442", href: "tel:+5562985915442" },
    ],
    email: "contato@recantocristovivo.com.br",
    visitingHours: "Segunda a sexta-feira, das 08h às 17h (visitas com agendamento prévio)",
    instagramHandle: "@recantocristovivo_",
    instagramUrl: "https://www.instagram.com/recantocristovivo_/",
    domain: "https://recantocristovivo.com.br",
  },
  pix: {
    keyRaw: "03603701000103",
    keyDisplay: "03.603.701/0001-03",
    keyType: "CNPJ",
    beneficiary: "Recanto Cristo Vivo",
    city: "Valparaiso GO",
  },
  bankAccount: {
    notice:
      "Para transferência bancária tradicional (TED/DOC) ou depósito identificado, utilize nossa Chave PIX CNPJ 03.603.701/0001-03 ou confirme agência e conta diretamente com nossa secretaria pelo WhatsApp (62) 99984-4541.",
  },
  impactMetrics: [
    {
      value: "+140",
      label: "Crianças atendidas por dia",
      detail: "Acolhimento diário no contraturno escolar com proteção e afeto.",
    },
    {
      value: "+300",
      label: "Famílias beneficiadas",
      detail: "Apoio contínuo com cestas básicas, roupas, palestras e cuidado social.",
    },
    {
      value: "+10.000",
      label: "Refeições servidas/mês",
      detail: "Café da manhã, almoço e lanche preparados diariamente com carinho.",
    },
    {
      value: "+40 anos",
      label: "Servindo a comunidade",
      detail: "Desde 1985 transformando realidades em Valparaíso de Goiás.",
    },
  ],
  sponsorshipPlans: [
    {
      id: "amigo-30",
      name: "Amigo da Criança",
      amount: 30,
      dailyEquivalent: "Equivale a R$ 1,00 por dia",
      badge: "Mais escolhido",
      impact:
        "Ajuda a garantir alimentação diária, cuidado, proteção, esportes e educação cristã para nossas crianças.",
      gatewayUrl: "",
    },
    {
      id: "amigo-60",
      name: "Amigo Guardião",
      amount: 60,
      dailyEquivalent: "Equivale a R$ 2,00 por dia",
      impact:
        "Contribui para as refeições mensais, material pedagógico e oficinas esportivas e culturais.",
      gatewayUrl: "",
    },
    {
      id: "amigo-100",
      name: "Amigo Mantenedor",
      amount: 100,
      dailyEquivalent: "Equivale a R$ 3,33 por dia",
      impact:
        "Fortalece o atendimento integral de múltiplas crianças e o apoio com cestas básicas às famílias.",
      gatewayUrl: "",
    },
  ] satisfies SponsorshipPlan[],
  physicalDonations: [
    {
      category: "Alimentos & Cestas Básicas",
      items: [
        "Arroz, feijão, macarrão, óleo e açúcar",
        "Leite integral, achocolatado e café",
        "Frutas, legumes, proteínas e itens de lanche",
        "Cestas básicas fechadas para as famílias atendidas",
      ],
    },
    {
      category: "Vestuário & Calçados",
      items: [
        "Roupas infantis e juvenis (4 a 17 anos)",
        "Tênis, chinelos e calçados em bom estado",
        "Agasalhos, meias e uniformes escolares",
        "Roupas adultas para o bazar e ações comunitárias",
      ],
    },
    {
      category: "Educação, Lazer & Higiene",
      items: [
        "Cadernos, lápis, mochilas e livros infantis",
        "Bolas de futebol, quimonos e jogos educativos",
        "Sabonete, creme dental, escovas e papel higiênico",
        "Produtos de limpeza para refeitório e salas",
      ],
    },
  ],
  verses: {
    matthew: {
      text: "Em verdade vos digo que, sempre que o fizestes a um destes meus pequeninos irmãos, a mim o fizestes.",
      reference: "Mateus 25:40",
    },
    isaiah: {
      text: "Aprendei a fazer o bem; buscai o que é justo; ajudai o oprimido; fazei justiça ao órfão, defendei a causa da viúva.",
      reference: "Isaías 1:17",
    },
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
