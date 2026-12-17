export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  schedule: string;
  ageRange: string;
  summary: string;
  description: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  accent: "blue" | "coral" | "green";
}

export const projects: ProjectItem[] = [
  {
    id: "alimentacao",
    slug: "alimentacao-diaria",
    title: "Alimentação Diária Balanceada",
    subtitle: "Café da manhã, almoço e lanche da tarde todos os dias",
    category: "Segurança Alimentar",
    schedule: "Segunda a sexta-feira • Manhã e tarde",
    ageRange: "Todas as crianças e adolescentes atendidos",
    summary:
      "Mais de 10.000 refeições nutritivas servidas mensalmente para garantir saúde, energia e dignidade no prato de cada criança.",
    description: [
      "A fome compromete o aprendizado, o crescimento e a alegria da infância. No Recanto Cristo Vivo, cada criança acolhida recebe refeições completas, preparadas com carinho em nossa cozinha todos os dias.",
      "Oferecemos café da manhã reforçado, almoço balanceado e lanche da tarde para mais de 140 crianças diariamente, além de apoiar mais de 300 famílias em situação de vulnerabilidade com cestas básicas.",
    ],
    highlights: [
      "+10.000 refeições nutritivas servidas por mês",
      "Café da manhã, almoço e lanche no contraturno",
      "Cardápio planejado para o desenvolvimento infantil",
      "Apoio complementar com cestas básicas para famílias",
    ],
    image: "/images/fotos/alimentacao-refeitorio.jpg",
    imageAlt: "Crianças realizando refeição no refeitório do Recanto Cristo Vivo",
    accent: "coral",
  },
  {
    id: "pedagogico",
    slug: "orientacao-pedagogica-e-cursos",
    title: "Orientação Pedagógica & Cursos",
    subtitle: "Reforço escolar, oficinas educativas e capacitação",
    category: "Educação e Futuro",
    schedule: "Contraturno escolar • Turmas matutinas e vespertinas",
    ageRange: "6 a 17 anos",
    summary:
      "Acompanhamento escolar diário, incentivo à leitura, oficinas culturais e cursos profissionalizantes para abrir novas oportunidades.",
    description: [
      "Enquanto não estão na escola regular, as crianças e adolescentes encontram no Recanto um ambiente seguro de aprendizagem, com apoio para tarefas de casa, alfabetização e reforço escolar.",
      "Para os jovens, também promovemos palestras educativas (como prevenção, saúde bucal e uso seguro da tecnologia) e cursos profissionalizantes que preparam para o primeiro emprego e fortalecem a autonomia.",
    ],
    highlights: [
      "Reforço escolar e acompanhamento de tarefas",
      "Oficinas culturais, leitura e expressão artística",
      "Palestras educativas com profissionais convidados",
      "Cursos profissionalizantes para adolescentes",
    ],
    image: "/images/fotos/pedagogico-sala.jpg",
    imageAlt: "Crianças em sala de aula com educadora no Recanto Cristo Vivo",
    accent: "blue",
  },
  {
    id: "esportes",
    slug: "pratica-de-esportes",
    title: "Prática de Esportes & Artes Marciais",
    subtitle: "Karatê, Jiu-Jitsu, Futebol e Capoeira",
    category: "Esporte e Disciplina",
    schedule: "Aulas semanais no campo e espaço multiuso",
    ageRange: "6 a 17 anos",
    summary:
      "Esporte como ferramenta de inclusão social, disciplina, respeito, saúde física e trabalho em equipe.",
    description: [
      "Em nosso campo gramado e espaço de tatame, as crianças descobrem talentos, gastam energia de forma saudável e aprendem valores fundamentais como respeito, autocontrole e cooperação.",
      "As modalidades de Karatê, Jiu-Jitsu, Futebol e Capoeira afastam crianças e jovens dos riscos das ruas e constroem autoestima e senso de pertencimento.",
    ],
    highlights: [
      "Karatê e Jiu-Jitsu com foco em respeito e disciplina",
      "Escolinha de Futebol no campo do Recanto",
      "Rodas de Capoeira valorizando cultura e movimento",
      "Uniformes e equipamentos mantidos por doações",
    ],
    image: "/images/fotos/esporte-time.jpg",
    imageAlt: "Time de futebol com uniformes verdes no campo do Recanto Cristo Vivo",
    accent: "green",
  },
  {
    id: "recreacao",
    slug: "atividades-recreativas",
    title: "Atividades Recreativas & Lazer",
    subtitle: "Brincadeiras, jogos e dinâmicas que ensinam",
    category: "Infância Protegida",
    schedule: "Diariamente no parquinho e pátio",
    ageRange: "4 a 14 anos",
    summary:
      "O direito de brincar em um espaço amplo, arborizado e seguro, com estímulo à convivência, criatividade e amizade.",
    description: [
      "Toda criança merece viver a infância com leveza e segurança. Nosso pátio aberto, parquinho e áreas de lazer permitem que as crianças corram, brinquem e construam memórias felizes.",
      "Por meio de jogos cooperativos, gincanas e brincadeiras orientadas, trabalhamos coordenação motora, partilha, escuta e resolução pacífica de conflitos.",
    ],
    highlights: [
      "Parquinho e ampla área verde ao ar livre",
      "Jogos cooperativos e dinâmicas em grupo",
      "Comemorações sazonais: Páscoa, Dia das Crianças e Natal",
      "Ambiente afetivo supervisionado por educadores",
    ],
    image: "/images/fotos/recreacao-parquinho.jpg",
    imageAlt: "Criança sorrindo enquanto brinca no parquinho do Recanto Cristo Vivo",
    accent: "coral",
  },
  {
    id: "valores",
    slug: "valores-e-cidadania",
    title: "Convivência, Vínculos e Cidadania (SCFV)",
    subtitle: "Serviço de Convivência e Fortalecimento de Vínculos com valores cristãos",
    category: "Acolhimento e SUAS",
    schedule: "Encontros diários de acolhimento",
    ageRange: "Todas as idades",
    summary:
      "Como parte da rede SUAS em articulação com CRAS e CREAS, desenvolvemos convivência protetiva, fortalecimento de vínculos familiares, valores cristãos e cidadania.",
    description: [
      "Desde 1985, o Recanto Cristo Vivo acredita que transformar uma realidade exige cuidar do corpo, da mente e do coração. Executamos o Serviço de Convivência e Fortalecimento de Vínculos (SCFV) integrado à rede do SUAS, compartilhando princípios cristãos de amor, respeito e solidariedade.",
      "Em articulação com o CRAS, o CREAS e as famílias, construímos vínculos de confiança para que cada criança e adolescente se reconheça como sujeito de direitos e dignidade.",
    ],
    highlights: [
      "Serviço de Convivência e Fortalecimento de Vínculos (SCFV)",
      "Articulação contínua com a rede SUAS (CRAS e CREAS)",
      "Ensino cristão acolhedor e formação cidadã",
      "Mais de 40 anos de história na comunidade",
    ],
    image: "/images/fotos/convivencia-sorrisos.jpg",
    imageAlt: "Crianças sorrindo juntas no pátio do Recanto Cristo Vivo",
    accent: "blue",
  },
  {
    id: "comunidade",
    slug: "recanto-da-comunidade",
    title: "Recanto da Comunidade",
    subtitle: "Ações sociais abertas às famílias de Valparaíso de Goiás",
    category: "Impacto Comunitário",
    schedule: "Mutirões mensais aos sábados",
    ageRange: "Crianças, jovens, pais e moradores da região",
    summary:
      "Mutirões mensais com café da manhã, almoço comunitário, palestras de prevenção e distribuição de cestas básicas, roupas e calçados.",
    description: [
      "O cuidado do Recanto ultrapassa os muros da instituição. Periodicamente realizamos o projeto Recanto da Comunidade, abrindo nossas portas para centenas de famílias do bairro Chácaras Anhanguera C e regiões vizinhas como Morada Nobre, Jardim Oriente e Chácaras Anhanguera A e B.",
      "Em cada edição reunimos voluntários e especialistas para oferecer palestras de saúde, assistência social e proteção infantil, além de servir refeições e doar itens essenciais.",
    ],
    highlights: [
      "Café da manhã e almoço gratuitos para a comunidade",
      "Distribuição de cestas básicas, roupas, calçados e utensílios",
      "Palestras temáticas (Maio Laranja, Saúde Bucal, Tecnologia)",
      "Rede ativa de voluntários e profissionais parceiros",
    ],
    image: "/images/fotos/espaco-patio.jpg",
    imageAlt: "Atividades ao ar livre no pátio amplo do Recanto Cristo Vivo",
    accent: "green",
  },
];
