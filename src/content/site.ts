// Todo o texto do site fica aqui para o conteúdo ser trocado sem mexer nos
// componentes. Os dados de contato são de exemplo: troque antes de publicar.

export const BRAND = {
  name: "Advocacia Moraes",
  shortName: "Moraes",
  tagline: "Advocacia e consultoria jurídica",
  since: 2017,
  developer: "Gustavo Moraes",
};

// Dados do advogado. Nome e OAB são placeholders: troque antes de publicar.
// A foto é lida de public/retrato.jpg; enquanto o arquivo não existir, o
// site mostra um espaço reservado no lugar.
export const LAWYER = {
  name: "Nome do Advogado",
  role: "Advogado",
  oab: "OAB/SP 000.000",
  photo: "/retrato.jpg",
  credentials: [
    "Formação em Direito",
    `Atuação desde ${2017}`,
    "Atendimento presencial em São Paulo e remoto em todo o Brasil",
  ],
};

export const CONTACT = {
  whatsapp: "5511985891926", // só dígitos, com DDI e DDD
  phoneDisplay: "(11) 98589-1926",
  email: "contato@advocaciamoraes.com.br",
  address: "Av. Manoel Isidoro Martins, 1042",
  city: "Guarulhos, São Paulo",
  hours: "Segunda a sexta, das 9h às 18h",
  instagram: "https://instagram.com/advocaciamoraes",
};

export const WHATSAPP_MESSAGE =
  "Olá! Encontrei o site da Advocacia Moraes e gostaria de agendar uma consulta.";

export function whatsappLink(message: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${CONTACT.address}, ${CONTACT.city}`
)}`;

export const NAV_LINKS = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "areas", label: "Áreas" },
  { id: "duvidas", label: "Dúvidas" },
  { id: "contato", label: "Contato" },
] as const;

export type SectionId = (typeof NAV_LINKS)[number]["id"];

export const HERO = {
  title: "Assessoria jurídica com clareza em cada etapa.",
  description:
    "Atendimento especializado para pessoas e empresas, com transparência, comunicação direta e compromisso com os interesses de quem confia no escritório.",
  note: `Escritório fundado em ${BRAND.since}. Primeira conversa sem compromisso.`,
};

export type ServiceIcon =
  | "scale"
  | "briefcase"
  | "building"
  | "receipt"
  | "home"
  | "cart";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
}

export const SERVICES: Service[] = [
  {
    id: "civil",
    title: "Direito Civil",
    description:
      "Contratos, responsabilidade civil, direito de família e sucessões, com orientação em cada decisão.",
    icon: "scale",
  },
  {
    id: "trabalhista",
    title: "Direito Trabalhista",
    description:
      "Representação em causas trabalhistas, defesa de direitos do trabalhador e assessoria preventiva para empresas.",
    icon: "briefcase",
  },
  {
    id: "empresarial",
    title: "Direito Empresarial",
    description:
      "Consultoria societária, contratos entre sócios, fusões, aquisições e registro de marcas e patentes.",
    icon: "building",
  },
  {
    id: "tributario",
    title: "Direito Tributário",
    description:
      "Planejamento tributário, defesa em processos administrativos e ações judiciais relacionadas a tributos.",
    icon: "receipt",
  },
  {
    id: "imobiliario",
    title: "Direito Imobiliário",
    description:
      "Compra, venda e locação de imóveis, regularização de documentação e ações possessórias.",
    icon: "home",
  },
  {
    id: "consumidor",
    title: "Direito do Consumidor",
    description:
      "Defesa dos direitos do consumidor, ações de indenização e representação em conflitos de consumo.",
    icon: "cart",
  },
];

export const ABOUT = {
  title: "Tradição e excelência jurídica, com atendimento próximo.",
  paragraphs: [
    `Fundada em ${BRAND.since}, a Advocacia Moraes oferece serviços jurídicos de alta qualidade, combinando experiência, atualização constante e ética para atender às necessidades de cada cliente.`,
    "Acreditamos que a confiança entre advogado e cliente é a base de qualquer demanda. Por isso, prezamos pela transparência, pela honestidade e pela comunicação clara em todas as etapas do processo.",
  ],
  values: [
    { label: "Ética", text: "Comprometimento com princípios éticos em todas as ações." },
    { label: "Excelência", text: "Busca constante pelos melhores resultados para cada cliente." },
    { label: "Dedicação", text: "Atendimento personalizado e dedicado a cada caso." },
    { label: "Atualização", text: "Estudo contínuo e aprimoramento técnico da equipe." },
  ],
};

export const FAQ = [
  {
    id: "prazo-trabalhista",
    question: "Qual é o prazo para entrar com uma ação trabalhista?",
    answer:
      "O prazo é de até 2 anos após o término do contrato de trabalho. Dentro dele, só é possível reclamar direitos dos últimos 5 anos, contados da data em que a ação é ajuizada.",
  },
  {
    id: "consulta-inicial",
    question: "Como funciona a consulta inicial?",
    answer:
      "A consulta pode ser agendada por telefone ou WhatsApp. Nesse atendimento analisamos o caso, esclarecemos dúvidas e apresentamos as estratégias possíveis. Em alguns casos, a primeira consulta é gratuita.",
  },
  {
    id: "documentos",
    question: "Quais documentos devo levar na primeira consulta?",
    answer:
      "Tudo o que estiver relacionado ao caso: contratos, comprovantes, notificações, e-mails e qualquer outro material que ajude a entender a situação jurídica.",
  },
  {
    id: "honorarios",
    question: "Como são cobrados os honorários?",
    answer:
      "Depende do tipo e da complexidade do caso. Podem ser valores fixos, mensais ou um percentual sobre o ganho da causa. Tudo é formalizado em contrato de prestação de serviços.",
  },
  {
    id: "outras-cidades",
    question: "O escritório atende fora de São Paulo?",
    answer:
      "Sim. Além da sede em São Paulo, realizamos atendimentos remotos para clientes de todo o Brasil e podemos nos deslocar para outras localidades quando necessário.",
  },
];
