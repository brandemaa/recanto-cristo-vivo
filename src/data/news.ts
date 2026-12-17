export interface NewsArticle {
  slug: string;
  title: string;
  category: "Ação Comunitária" | "Campanha" | "Educação & Prevenção";
  dateLabel: string;
  isoDate: string;
  summary: string;
  coverImage: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
  location: string;
  highlights: string[];
  content: string[];
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "recanto-da-comunidade-palestra-tecnologia",
    title: "Recanto da Comunidade: Palestra sobre Tecnologia e Mídias Sociais",
    category: "Educação & Prevenção",
    dateLabel: "25 de Julho",
    isoDate: "2026-07-25",
    summary:
      "Edição especial com orientação para crianças, adolescentes e famílias sobre o uso consciente da tecnologia e os perigos nas redes sociais, com café da manhã, almoço e doações.",
    coverImage: "/images/eventos/palestra-tecnologia-julho.jpg",
    coverWidth: 1080,
    coverHeight: 1350,
    coverAlt:
      "Cartaz do evento Recanto da Comunidade com palestra sobre tecnologia e mídias sociais",
    location: "Rua Amazonas, Qd. 02, Lt. 03 — Chácaras Anhanguera C, Valparaíso de Goiás",
    highlights: [
      "Palestra aberta sobre uso consciente da tecnologia e segurança digital",
      "Café da manhã e almoço gratuitos para todas as famílias presentes",
      "Distribuição de roupas, sapatos e cestas básicas",
    ],
    content: [
      "O acesso cada vez mais cedo a celulares e redes sociais exige diálogo, orientação e cuidado próximo das famílias. Pensando nisso, o Recanto Cristo Vivo promoveu mais uma edição do Recanto da Comunidade dedicada ao tema 'Uso da tecnologia, mídias sociais e perigos nas redes'.",
      "Além do momento formativo voltado para pais, responsáveis, crianças e adolescentes, o encontro contou com café da manhã e almoço comunitário preparados pela nossa equipe e voluntários.",
      "Durante toda a manhã, também realizamos a entrega de roupas, calçados e cestas básicas às famílias acompanhadas pela instituição, fortalecendo os laços de proteção social no bairro.",
    ],
  },
  {
    slug: "maio-laranja-conscientizacao-e-protecao-infantil",
    title: "Maio Laranja: Conscientização e Combate ao Abuso Infantil",
    category: "Ação Comunitária",
    dateLabel: "30 de Maio",
    isoDate: "2026-05-30",
    summary:
      "Encontro com a assistente social Maria Yvelonia (Presidente da Pestalozzi de Valparaíso de Goiás) focado na proteção de crianças e adolescentes, acompanhado de refeições e doações.",
    coverImage: "/images/eventos/maio-laranja.jpg",
    coverWidth: 1080,
    coverHeight: 1350,
    coverAlt:
      "Material de divulgação da palestra Maio Laranja no Recanto Cristo Vivo",
    location: "Sede do Recanto Cristo Vivo — Valparaíso de Goiás",
    highlights: [
      "Palestra Maio Laranja com a assistente social Maria Yvelonia",
      "Informação acessível para prevenção e proteção de crianças e adolescentes",
      "Distribuição de roupas, calçados, utensílios e refeições completas",
    ],
    content: [
      "Proteger a infância é um compromisso diário no Recanto Cristo Vivo. Dentro da campanha Maio Laranja, recebemos Maria Yvelonia, assistente social e presidente da Pestalozzi de Valparaíso de Goiás, para uma conversa franca e acolhedora com a comunidade.",
      "O encontro trouxe orientações práticas para que famílias e educadores saibam identificar sinais de risco, acolher crianças com respeito e acionar os canais de proteção sempre que necessário.",
      "Como em todas as edições do Recanto da Comunidade, a manhã foi celebrada com café da manhã, almoço e entrega solidária de roupas, calçados e utensílios domésticos.",
    ],
  },
  {
    slug: "saude-bucal-e-distribuicao-de-cestas-basicas",
    title: "Saúde Bucal para Crianças e Entrega de Cestas Básicas",
    category: "Ação Comunitária",
    dateLabel: "25 de Abril",
    isoDate: "2026-04-25",
    summary:
      "Ação comunitária reuniu a Dra. Keylla Marinho e o Dr. Eliel de Carvalho para orientar nossas crianças sobre saúde bucal, além de distribuir cestas básicas, roupas e calçados.",
    coverImage: "/images/eventos/recanto-comunidade-abril.jpg",
    coverWidth: 1200,
    coverHeight: 1698,
    coverAlt:
      "Cartaz da ação Recanto da Comunidade de abril com palestra sobre saúde bucal",
    location: "Sede do Recanto Cristo Vivo — Valparaíso de Goiás",
    highlights: [
      "Palestra educativa sobre saúde bucal com Dra. Keylla Marinho e Dr. Eliel de Carvalho",
      "Café da manhã e almoço servidos às famílias participantes",
      "Entrega de cestas básicas, roupas e calçados arrecadados com parceiros",
    ],
    content: [
      "Cuidar do sorriso das crianças faz parte do cuidado integral. Em abril, o projeto Recanto da Comunidade recebeu a Dra. Keylla Marinho e o Dr. Eliel de Carvalho para uma manhã leve e didática sobre escovação e prevenção em saúde bucal.",
      "Os profissionais voluntários responderam dúvidas das famílias e reforçaram hábitos saudáveis de higiene no dia a dia, de forma acessível e divertida para os pequenos.",
      "Ao final da programação, as famílias compartilharam o almoço preparado com apoio de doadores e levaram para casa cestas básicas, roupas e calçados.",
    ],
  },
  {
    slug: "campanha-seja-um-amigo-da-crianca",
    title: "Campanha Seja um Amigo da Criança: Com R$ 1 por dia você protege um futuro",
    category: "Campanha",
    dateLabel: "Campanha Contínua",
    isoDate: "2026-03-01",
    summary:
      "Nosso programa de apadrinhamento mensal permite que qualquer pessoa garanta alimentação, reforço escolar, esportes e proteção diária para uma criança por apenas R$ 30/mês.",
    coverImage: "/images/eventos/campanha-amigo-da-crianca.jpg",
    coverWidth: 1080,
    coverHeight: 1350,
    coverAlt: "Cartaz oficial da campanha Seja um Amigo da Criança",
    location: "Valparaíso de Goiás — Adesão online ou via PIX",
    highlights: [
      "Contribuição mensal a partir de R$ 30,00 (equivalente a R$ 1,00 por dia)",
      "Sustenta café da manhã, almoço, lanche, esportes e reforço escolar",
      "Previsibilidade financeira para manter as portas abertas o ano inteiro",
    ],
    content: [
      "Como Organização da Sociedade Civil sem fins lucrativos e sem verba fixa garantida, o Recanto Cristo Vivo depende da constância de corações generosos para manter cada refeição, oficina e aula de esporte em funcionamento.",
      "A campanha 'Seja um Amigo da Criança' nasceu para tornar essa ajuda simples e acessível: com R$ 30,00 por mês — apenas R$ 1,00 por dia — você ajuda a manter o atendimento integral de crianças em situação de vulnerabilidade.",
      "Você pode participar escolhendo um dos planos mensais na página Como Ajudar ou agendando seu PIX recorrente direto para a chave oficial do Recanto: 03.603.701/0001-03.",
    ],
  },
];
