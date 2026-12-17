export interface TransparencyDocument {
  id: string;
  title: string;
  category:
    | "Institucional & Estatuto"
    | "Relatórios de Atividades"
    | "Demonstrativos Financeiros"
    | "Certidões & Conselhos";
  year: string;
  description: string;
  /**
   * Quando o PDF estiver hospedado em `public/docs/arquivo.pdf`,
   * informe "/docs/arquivo.pdf". Enquanto for null, o portal exibe
   * botão seguro de solicitação direta pela Secretaria/Transparência.
   */
  fileUrl: string | null;
}

export interface ResourceAllocationItem {
  label: string;
  percentage: number;
  description: string;
  colorClass: string;
  fillColor: string;
}

export const resourceAllocation: ResourceAllocationItem[] = [
  {
    label: "Alimentação e Nutrição Diária",
    percentage: 42,
    description:
      "Insumos para mais de 10.000 refeições mensais (café da manhã, almoço e lanche) e cestas básicas.",
    colorClass: "bg-brand-coral-cta",
    fillColor: "#C8452E",
  },
  {
    label: "Educação, Esportes e Equipe Pedagógica",
    percentage: 34,
    description:
      "Educadores, materiais escolares, oficinas culturais, uniformes e atividades esportivas.",
    colorClass: "bg-brand-blue",
    fillColor: "#1F458C",
  },
  {
    label: "Estrutura, Manutenção e Utilidades",
    percentage: 16,
    description:
      "Energia, água, gás de cozinha, limpeza, higiene e manutenção da sede em Valparaíso de Goiás.",
    colorClass: "bg-brand-green-dark",
    fillColor: "#2B6D2E",
  },
  {
    label: "Gestão, Contabilidade e Prestação de Contas",
    percentage: 8,
    description:
      "Obrigações legais, contabilidade da OSC, documentação institucional e transparência.",
    colorClass: "bg-amber-700",
    fillColor: "#B45309",
  },
];

export const transparencyDocuments: TransparencyDocument[] = [
  {
    id: "estatuto-social",
    title: "Estatuto Social Consolidado",
    category: "Institucional & Estatuto",
    year: "Vigente",
    description:
      "Documento constitutivo que rege os objetivos sociais sem fins lucrativos e a governança do Recanto Cristo Vivo.",
    fileUrl: null,
  },
  {
    id: "ata-diretoria",
    title: "Ata de Eleição e Posse da Diretoria",
    category: "Institucional & Estatuto",
    year: "Mandato Atual",
    description:
      "Registro oficial dos dirigentes responsáveis pela administração e representação legal da OSC.",
    fileUrl: null,
  },
  {
    id: "cartao-cnpj",
    title: "Comprovante de Inscrição e Situação Cadastral (CNPJ)",
    category: "Certidões & Conselhos",
    year: "2026",
    description:
      "Cadastro Nacional da Pessoa Jurídica nº 03.603.701/0001-03 regularizado para parcerias e doações.",
    fileUrl: null,
  },
  {
    id: "relatorio-atividades-2025",
    title: "Relatório Anual de Atividades e Impacto Social",
    category: "Relatórios de Atividades",
    year: "2025",
    description:
      "Resumo das oficinas, atendimentos diários, refeições servidas e ações do Recanto da Comunidade.",
    fileUrl: null,
  },
  {
    id: "balanco-2025",
    title: "Balanço Patrimonial e Demonstrativo de Receitas e Despesas",
    category: "Demonstrativos Financeiros",
    year: "2025",
    description:
      "Prestação de contas detalhada sobre a origem das doações e a aplicação integral nos projetos sociais.",
    fileUrl: null,
  },
  {
    id: "certificacoes-oficiais",
    title: "Certificações CEBAS, CNEAS, CMDCA, CMAS e Utilidade Pública",
    category: "Certidões & Conselhos",
    year: "Vigente",
    description:
      "Comprovantes de registro nos conselhos CMDCA e CMAS, títulos de Utilidade Pública Municipal, Estadual e Federal, e reconhecimento pelo Ministério (CEBAS e CNEAS).",
    fileUrl: null,
  },
  {
    id: "certidoes-negativas",
    title: "Certidões de Regularidade Fiscal e Habilitação para Incentivos",
    category: "Certidões & Conselhos",
    year: "2026",
    description:
      "Conjunto de certidões negativas federais, estaduais e municipais necessárias para editais, convênios SUAS e projetos com incentivo fiscal (IRPJ/FIA).",
    fileUrl: null,
  },
];

export const governanceFAQ = [
  {
    question: "O Recanto Cristo Vivo possui fins lucrativos ou verba pública fixa?",
    answer:
      "Não. Somos uma Organização da Sociedade Civil (OSC) sem fins lucrativos. Não contamos com verba fixa garantida e mantemos nossas portas abertas graças às doações recorrentes do programa Amigo da Criança, contribuições via PIX, empresas parceiras e ações comunitárias.",
  },
  {
    question: "Como posso conferir se a chave PIX pertence realmente à instituição?",
    answer:
      "Nossa chave PIX oficial é o próprio CNPJ da instituição: 03.603.701/0001-03. Antes de confirmar qualquer transferência no aplicativo do seu banco, verifique sempre se o recebedor exibido é o Recanto Cristo Vivo.",
  },
  {
    question: "Empresas ou pessoas físicas podem visitar a sede para auditar ou conhecer o trabalho?",
    answer:
      "Sim! Transparência também se faz de portas abertas. Recebemos visitas agendadas de doadores, empresas, igrejas e conselhos na Rua Amazonas, Qd. 02, Lt. 03, Chácaras Anhanguera C, em Valparaíso de Goiás - GO.",
  },
  {
    question: "Como solicitar uma cópia digital de certidões ou relatórios para edital ou compliance?",
    answer:
      "Caso algum PDF específico ainda não esteja publicado para download imediato nesta página, basta clicar em 'Solicitar documento' ou entrar em contato pelo nosso WhatsApp institucional (62) 99984-4541.",
  },
];
