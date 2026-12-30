export const SIQUEIRA_INFO = {
  brandName: "Siqueira Industrial",
  legalName: "Siqueira Manutenção Industrial Ltda",
  cnpj: "35.822.382/0001-13",
  administrator: "Luiz Carlos de Siqueira",
  cnae: "3314-7/19",
  cnaeDescription:
    "Manutenção e reparação de máquinas e equipamentos para as indústrias de alimentos, bebidas e fumo",
  foundedDate: "19/12/2019",
  yearsActiveLabel: "+7 anos de atuação",
  taxRegime: "Microempresa — Simples Nacional",
  cityState: "Chapecó/SC",
  address: {
    street: "Rua Ulysses Bartolomei, 24 (Letra E)",
    neighborhood: "Bairro Desbravador",
    city: "Chapecó",
    state: "SC",
    cep: "89811-362",
    full: "Rua Ulysses Bartolomei, 24 (Letra E) — Bairro Desbravador, Chapecó/SC — CEP 89811-362",
  },
  serviceHoursNote: "Atendimento sob consulta / Orçamento pelo WhatsApp",
  phoneDisplay: "(49) 99996-8965",
  phoneRaw: "5549999968965",
  phoneHref: "tel:+5549999968965",
  email: "siqueiraindustrialcco@gmail.com",
  emailHref: "mailto:siqueiraindustrialcco@gmail.com",
  instagramHandle: "@siqueiraindustrial",
  instagramUrl: "https://www.instagram.com/siqueiraindustrial/",
  facebookName: "Siqueira Industrial Ltda",
  facebookUrl:
    "https://www.facebook.com/search/top/?q=Siqueira%20Industrial%20Ltda",
  defaultWhatsAppUrl:
    "https://wa.me/5549999968965?text=Ol%C3%A1%21+Vim+pelo+site+da+Siqueira+Industrial+e+gostaria+de+solicitar+um+or%C3%A7amento.",
  googleMapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Rua+Ulysses+Bartolomei%2C+24+Letra+E+-+Desbravador%2C+Chapec%C3%B3+-+SC%2C+89811-362",
  siteUrl: "https://siqueira-industrial.vercel.app",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  if (!customMessage) {
    return SIQUEIRA_INFO.defaultWhatsAppUrl;
  }
  return `https://wa.me/${SIQUEIRA_INFO.phoneRaw}?text=${encodeURIComponent(
    customMessage
  )}`;
}

export const NAV_LINKS = [
  { label: "SERVIÇOS", href: "#servicos" },
  { label: "AÇO & INOX", href: "#aco-inox" },
  { label: "SEGMENTOS", href: "#segmentos" },
  { label: "LOCALIZAÇÃO", href: "#localizacao" },
  { label: "CONTATO", href: "#contato" },
] as const;

export const HERO_PILLARS = [
  {
    code: "01",
    title: "+7 Anos de Atuação",
    description: "Desde dezembro de 2019 em Chapecó/SC",
  },
  {
    code: "02",
    title: "Alimentos & Bebidas",
    description: "Manutenção de máquinas e equipamentos",
  },
  {
    code: "03",
    title: "Aço & Inox Sob Medida",
    description: "Projetos, peças e estruturas para buffets",
  },
  {
    code: "04",
    title: "4 Segmentos",
    description: "Industrial, comercial, predial e residencial",
  },
] as const;

export interface ServiceItem {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: string[];
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "manutencao-industrial",
    code: "01",
    shortLabel: "Manutenção Industrial",
    title: "Manutenção Industrial",
    subtitle: "Alimentos, Bebidas e Fumo — CNAE 3314-7/19",
    description:
      "Reparo e manutenção técnica de máquinas e equipamentos industriais, com foco especializado nas exigências de precisão, higiene e continuidade operacional das indústrias de alimentos, bebidas e fumo.",
    image: "/images/srv-manutencao.jpg",
    imageAlt:
      "Maquinário industrial em aço inox escovado para indústria de alimentos e bebidas com tubulações e válvulas de precisão",
    specs: [
      "Manutenção corretiva e preventiva em equipamentos industriais",
      "Atuação técnica especializada no setor alimentício, de bebidas e fumo",
      "Rigor de acabamento e durabilidade em componentes metálicos e inox",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Siqueira Industrial e gostaria de solicitar um orçamento para Manutenção Industrial (máquinas e equipamentos).",
  },
  {
    id: "projetos-aco-inox",
    code: "02",
    shortLabel: "Aço Inox & Buffets",
    title: "Projetos e Estruturas em Aço Inox",
    subtitle: "Buffets, Cozinhas Industriais, Restaurantes e Indústrias",
    description:
      "Fabricação de peças, mobiliário e estruturas personalizadas em aço inox com acabamento técnico apurado, projetadas sob medida para buffets, cozinhas industriais, restaurantes e linhas produtivas.",
    image: "/images/srv-inox.jpg",
    imageAlt:
      "Estruturas, bancadas e componentes sob medida em aço inox escovado em oficina metalúrgica organizada",
    specs: [
      "Estruturas e mobiliário em aço inox para buffets e restaurantes",
      "Peças e bancadas personalizadas para cozinhas industriais",
      "Soldagem e acabamento de alta durabilidade para ambientes exigentes",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Siqueira Industrial e gostaria de solicitar um orçamento para Projetos e Estruturas em Aço Inox.",
  },
  {
    id: "solucoes-sob-medida-aco",
    code: "03",
    shortLabel: "Soluções em Aço",
    title: "Soluções Sob Medida em Aço",
    subtitle: "Demandas Industriais, Comerciais, Prediais e Residenciais",
    description:
      "Atendimento técnico e fabricação sob medida em aço para projetos estruturais e funcionais, adaptados às medidas, cargas e exigências de cada espaço industrial, comercial, predial ou residencial.",
    image: "/images/srv-aco.jpg",
    imageAlt:
      "Estruturas metálicas sob medida em aço e inox instaladas em ambiente comercial e predial contemporâneo",
    specs: [
      "Fabricação personalizada conforme medidas e necessidade técnica",
      "Estruturas e suportes metálicos para comércios, prédios e indústrias",
      "Atendimento direto em Chapecó/SC com orçamento ágil pelo WhatsApp",
    ],
    whatsappMessage:
      "Olá! Vim pelo site da Siqueira Industrial e gostaria de solicitar um orçamento para Soluções Sob Medida em Aço.",
  },
];

export const INOX_HIGHLIGHTS = [
  {
    code: "INOX-01",
    title: "Mobiliário & Estruturas para Buffets e Restaurantes",
    description:
      "Bancadas, balcões e estruturas em aço inox desenvolvidas sob medida para operação comercial, cozinhas industriais e atendimento gastronômico com facilidade de higienização e longa vida útil.",
    image: "/images/srv-buffet.jpg",
    imageAlt:
      "Bancadas e estruturas personalizadas em aço inox escovado para buffets, cozinhas industriais e restaurantes",
    whatsappMessage:
      "Olá! Vim pelo site da Siqueira Industrial e gostaria de orçamento para estruturas e mobiliário em aço inox para buffet/restaurante.",
  },
  {
    code: "INOX-02",
    title: "Soldagem de Precisão & Acabamento Técnico",
    description:
      "Execução metalúrgica focada em união estrutural limpa, resistência mecânica e padrão visual uniforme em aço inox e aço para ambientes industriais de alimentos, bebidas e projetos comerciais.",
    image: "/images/srv-solda.jpg",
    imageAlt:
      "Detalhe macro de soldagem TIG de alta precisão em aço inox escovado com cordão uniforme",
    whatsappMessage:
      "Olá! Vim pelo site da Siqueira Industrial e gostaria de conversar sobre um projeto ou serviço de soldagem e acabamento em aço inox.",
  },
] as const;

export const SEGMENTS = [
  {
    code: "01",
    title: "Industrial",
    summary:
      "Manutenção de máquinas e equipamentos para indústrias de alimentos, bebidas e fumo, além de peças e estruturas em aço e inox.",
    image: "/images/srv-manutencao.jpg",
    imageAlt:
      "Maquinário industrial em aço inox escovado para indústrias de alimentos e bebidas",
    whatsappMessage:
      "Olá! Preciso de atendimento para o segmento Industrial (manutenção de máquinas ou projeto em aço/inox).",
  },
  {
    code: "02",
    title: "Comercial",
    summary:
      "Mobiliário, bancadas e estruturas sob medida em aço inox para buffets, restaurantes, cozinhas comerciais e estabelecimentos.",
    image: "/images/srv-buffet.jpg",
    imageAlt:
      "Bancadas e estruturas personalizadas em aço inox escovado para buffets e restaurantes",
    whatsappMessage:
      "Olá! Preciso de orçamento para o segmento Comercial (estruturas ou mobiliário em aço inox sob medida).",
  },
  {
    code: "03",
    title: "Predial",
    summary:
      "Soluções técnicas, suportes e estruturas personalizadas em aço e inox para condomínios, acessos e edificações.",
    image: "/images/srv-aco.jpg",
    imageAlt:
      "Estruturas metálicas e corrimãos sob medida em aço e inox para ambientes prediais",
    whatsappMessage:
      "Olá! Preciso de orçamento para o segmento Predial (soluções sob medida em aço e inox).",
  },
  {
    code: "04",
    title: "Residencial",
    summary:
      "Projetos personalizados em aço e inox sob medida com acabamento durável e execução técnica cuidadosa.",
    image: "/images/srv-inox.jpg",
    imageAlt:
      "Peças e estruturas personalizadas em aço inox escovado fabricadas sob medida",
    whatsappMessage:
      "Olá! Preciso de orçamento para um projeto Residencial sob medida em aço ou inox.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Envie sua Demanda pelo WhatsApp",
    description:
      "Descreva a necessidade de manutenção de máquina ou o projeto sob medida em aço e inox diretamente pelo número (49) 99996-8965.",
  },
  {
    step: "02",
    title: "Análise Técnica & Medidas",
    description:
      "Avaliamos especificações, medidas, tipo de equipamento ou aplicação (industrial, comercial, predial ou residencial).",
  },
  {
    step: "03",
    title: "Orçamento Personalizado",
    description:
      "Elaboramos a proposta técnica sob medida de acordo com o escopo real da peça, estrutura ou serviço de manutenção.",
  },
  {
    step: "04",
    title: "Execução, Fabricação & Entrega",
    description:
      "Realizamos a manutenção ou fabricação em aço e inox com rigor de acabamento e compromisso com a durabilidade.",
  },
] as const;
