export interface CrocaFlavor {
  id: string;
  handle: string;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  price: number;
  weight: string;
  badge?: string;
  accentColor: string;
  image: string;
  packagingImage: string;
  gallery: string[];
  tags: string[];
  zeroSugarVegan?: boolean;
}

export interface CrocaKit {
  id: string;
  handle: string;
  name: string;
  subtitle: string;
  description: string;
  packs: number;
  discountPercent: number;
  originalPrice: number;
  price: number;
  unitPrice: number;
  image: string;
  packagingImage: string;
  gallery: string[];
  includedFlavors?: string[];
  customizable?: boolean;
  tags: string[];
}

export const UNIT_PRICE = 35.89;
export const MAX_INSTALLMENTS = 5;

export const CROCA_BRAND = {
  name: "Crocá",
  tagline: "Morango que estala, chocolate que derrete.",
  description:
    "Morango inteiro liofilizado e crocante dentro de uma casquinha de chocolate. Pacote selado de 250 g em 7 sabores oficiais.",
  legalName: "ANDALUZ COMÉRCIO DE ALIMENTOS LTDA",
  cnpj: "48.277.183/0001-13",
  address: "R. Visconde de Parnaíba, 79 – Brás, São Paulo – SP, 03045-000",
  contactEmail: "contato@croca.shop",
  salesEmail: "vendas@croca.shop",
  whatsapp: "(11) 91578-7024",
  whatsappDigits: "5511915787024",
  phone: "(11) 3271-5444",
  logoDark: "/images/croca/logo-croca.svg",
  logoWhite: "/images/croca/logo-croca-white.svg",
  symbol: "/images/croca/symbol-croca.svg",
};

export const CROCA_FLAVORS: CrocaFlavor[] = [
  {
    id: "croca-ao-leite-250g",
    handle: "croca-ao-leite",
    name: "Crocá Ao Leite — 250 g",
    shortName: "Ao Leite",
    subtitle: "O clássico cremoso que equilibra o azedinho natural do morango.",
    description:
      "Morango inteiro liofilizado e crocante dentro de uma casquinha generosa de chocolate ao leite. Pacote selado de 250 g com rotulagem completa de ingredientes, tabela nutricional e alergênicos.",
    price: UNIT_PRICE,
    weight: "250 g",
    accentColor: "#6B3E26",
    image: "/src/assets/images/produto_ao_leite_1797034261068.jpg",
    packagingImage: "/images/croca/sabor-ao-leite.webp",
    gallery: [
      "/src/assets/images/produto_ao_leite_1797034261068.jpg",
      "/images/croca/sabor-ao-leite.webp",
      "/images/croca/pov-corte.webp",
      "/images/croca/take-ao-leite.webp",
    ],
    tags: ["sabores", "classico", "ao-leite", "250g"],
  },
  {
    id: "croca-branco-250g",
    handle: "croca-branco",
    name: "Crocá Branco — 250 g",
    shortName: "Branco",
    subtitle: "Chocolate branco aveludado com contraste crocante da fruta inteira.",
    description:
      "Morango inteiro liofilizado envolto em casquinha cremosa de chocolate branco. Leve, crocante por dentro e suave por fora. Pacote selado de 250 g.",
    price: UNIT_PRICE,
    weight: "250 g",
    accentColor: "#D9C3A3",
    image: "/src/assets/images/produto_branco_1797034262606.jpg",
    packagingImage: "/images/croca/sabor-branco.webp",
    gallery: [
      "/src/assets/images/produto_branco_1797034262606.jpg",
      "/images/croca/sabor-branco.webp",
      "/images/croca/pov-sabores.webp",
      "/images/croca/detalhe-textura.webp",
    ],
    tags: ["sabores", "classico", "branco", "250g"],
  },
  {
    id: "croca-rubi-250g",
    handle: "croca-rubi",
    name: "Crocá Rubi — 250 g",
    shortName: "Rubi",
    subtitle: "Notas frutadas de frutas vermelhas com acidez delicada e visual marcante.",
    description:
      "Morango inteiro liofilizado drageado em chocolate rubi de notas frutadas intensas. Uma combinação vibrante que estala na primeira mordida. Pacote selado de 250 g.",
    price: UNIT_PRICE,
    weight: "250 g",
    accentColor: "#C84B6E",
    image: "/src/assets/images/produto_rubi_1797034262080.jpg",
    packagingImage: "/images/croca/sabor-rubi.webp",
    gallery: [
      "/src/assets/images/produto_rubi_1797034262080.jpg",
      "/images/croca/sabor-rubi.webp",
      "/images/croca/take-rubi.webp",
      "/images/croca/detalhe-textura.webp",
    ],
    tags: ["sabores", "frutado", "rubi", "250g"],
  },
  {
    id: "croca-limao-siciliano-250g",
    handle: "croca-limao-siciliano",
    name: "Crocá Limão Siciliano — 250 g",
    shortName: "Limão Siciliano",
    subtitle: "Refrescância cítrica envolvente sobre o morango inteiro crocante.",
    description:
      "Morango inteiro liofilizado coberto com chocolate cremoso de limão siciliano. Equilíbrio refrescante entre o cítrico aromático e a crocância da fruta. Pacote selado de 250 g.",
    price: UNIT_PRICE,
    weight: "250 g",
    accentColor: "#B7C93A",
    image: "/src/assets/images/produto_limao_1797034263845.jpg",
    packagingImage: "/images/croca/sabor-limao.webp",
    gallery: [
      "/src/assets/images/produto_limao_1797034263845.jpg",
      "/images/croca/sabor-limao.webp",
      "/images/croca/take-limao.webp",
      "/images/croca/pov-sabores.webp",
    ],
    tags: ["sabores", "frutado", "limao", "250g"],
  },
  {
    id: "croca-70-cacau-250g",
    handle: "croca-70-cacau",
    name: "Crocá 70% Cacau — 250 g",
    shortName: "70% Cacau",
    subtitle: "Chocolate amargo intenso para quem prefere menos doçura e mais cacau.",
    description:
      "Morango inteiro liofilizado com casquinha de chocolate 70% cacau. Sabor profundo, elegante e equilibrado com o toque azedinho do morango. Pacote selado de 250 g.",
    price: UNIT_PRICE,
    weight: "250 g",
    accentColor: "#2C1B18",
    image: "/src/assets/images/produto_70_cacau_1797034265321.jpg",
    packagingImage: "/images/croca/sabor-70-cacau.webp",
    gallery: [
      "/src/assets/images/produto_70_cacau_1797034265321.jpg",
      "/images/croca/sabor-70-cacau.webp",
      "/images/croca/pov-corte.webp",
      "/images/croca/detalhe-textura.webp",
    ],
    tags: ["sabores", "intenso", "70-cacau", "250g"],
  },
  {
    id: "croca-preto-zero-250g",
    handle: "croca-preto-zero",
    name: "Crocá Preto Zero Açúcar & Vegano — 250 g",
    shortName: "Preto Zero",
    subtitle: "Cobertura de chocolate escuro zero adição de açúcares e 100% vegana.",
    description:
      "Morango inteiro liofilizado e crocante coberto com chocolate escuro zero açúcar e vegano. Toda a crocância do Crocá para quem busca opção sem açúcar adicionado e sem ingredientes de origem animal. Pacote selado de 250 g.",
    price: UNIT_PRICE,
    weight: "250 g",
    badge: "Zero Açúcar & Vegano",
    accentColor: "#1F2937",
    image: "/images/croca/pov-corte.webp",
    packagingImage: "/images/croca/sabor-preto-zero.webp",
    gallery: [
      "/images/croca/pov-corte.webp",
      "/images/croca/sabor-preto-zero.webp",
      "/src/assets/images/produto_70_cacau_1797034265321.jpg",
      "/images/croca/detalhe-textura.webp",
    ],
    tags: ["sabores", "zero", "vegano", "preto-zero", "250g"],
    zeroSugarVegan: true,
  },
  {
    id: "croca-branco-zero-250g",
    handle: "croca-branco-zero",
    name: "Crocá Branco Zero Açúcar & Vegano — 250 g",
    shortName: "Branco Zero",
    subtitle: "Cobertura branca cremosa zero adição de açúcares e 100% vegana.",
    description:
      "Morango inteiro liofilizado e crocante coberto com chocolate branco zero açúcar e vegano. Doçura equilibrada e textura crocante em pacote selado de 250 g.",
    price: UNIT_PRICE,
    weight: "250 g",
    badge: "Zero Açúcar & Vegano",
    accentColor: "#9CA3AF",
    image: "/src/assets/images/produto_branco_zero_1797034264973.jpg",
    packagingImage: "/images/croca/sabor-branco-zero.webp",
    gallery: [
      "/src/assets/images/produto_branco_zero_1797034264973.jpg",
      "/images/croca/sabor-branco-zero.webp",
      "/images/croca/pov-sabores.webp",
      "/images/croca/detalhe-textura.webp",
    ],
    tags: ["sabores", "zero", "vegano", "branco-zero", "250g"],
    zeroSugarVegan: true,
  },
];

export const CROCA_KITS: CrocaKit[] = [
  {
    id: "kit-dupla-classica",
    handle: "kit-dupla-classica",
    name: "Dupla Clássica (2 × 250 g)",
    subtitle: "Ao Leite + Branco · 5% OFF",
    description:
      "Ao Leite e Branco, a dupla perfeita para começar. Contém 2 pacotes selados de 250 g (500 g no total) com 5% de desconto progressivo real sobre R$ 35,89/pacote.",
    packs: 2,
    discountPercent: 5,
    originalPrice: 71.78,
    price: 68.19,
    unitPrice: 34.10,
    image: "/images/croca/detalhe-textura.webp",
    packagingImage: "/images/croca/sabor-ao-leite.webp",
    gallery: [
      "/images/croca/detalhe-textura.webp",
      "/src/assets/images/produto_ao_leite_1797034261068.jpg",
      "/src/assets/images/produto_branco_1797034262606.jpg",
      "/images/croca/sabor-ao-leite.webp",
      "/images/croca/sabor-branco.webp",
    ],
    includedFlavors: ["Ao Leite", "Branco"],
    tags: ["kits", "dupla", "5-off"],
  },
  {
    id: "kit-dupla-frutada",
    handle: "kit-dupla-frutada",
    name: "Dupla Frutada (2 × 250 g)",
    subtitle: "Rubi + Limão Siciliano · 5% OFF",
    description:
      "Rubi e Limão Siciliano, para quem gosta de sabor frutado e cítrico. Contém 2 pacotes selados de 250 g (500 g no total) com 5% OFF.",
    packs: 2,
    discountPercent: 5,
    originalPrice: 71.78,
    price: 68.19,
    unitPrice: 34.10,
    image: "/src/assets/images/produto_rubi_1797034262080.jpg",
    packagingImage: "/images/croca/sabor-rubi.webp",
    gallery: [
      "/src/assets/images/produto_rubi_1797034262080.jpg",
      "/src/assets/images/produto_limao_1797034263845.jpg",
      "/images/croca/pov-sabores.webp",
      "/images/croca/sabor-rubi.webp",
      "/images/croca/sabor-limao.webp",
    ],
    includedFlavors: ["Rubi", "Limão Siciliano"],
    tags: ["kits", "dupla", "5-off"],
  },
  {
    id: "kit-trio-favoritos",
    handle: "kit-trio-favoritos",
    name: "Trio Favoritos (3 × 250 g)",
    subtitle: "Ao Leite + Branco + Rubi · 10% OFF",
    description:
      "Ao Leite, Branco e Rubi no mesmo pedido. Os 3 sabores mais pedidos da Crocá em pacotes de 250 g (750 g no total) com 10% de desconto real.",
    packs: 3,
    discountPercent: 10,
    originalPrice: 107.67,
    price: 96.90,
    unitPrice: 32.30,
    image: "/images/croca/detalhe-textura.webp",
    packagingImage: "/images/croca/kit-mix-3-sabores.webp",
    gallery: [
      "/images/croca/detalhe-textura.webp",
      "/images/croca/kit-mix-3-sabores.webp",
      "/src/assets/images/produto_ao_leite_1797034261068.jpg",
      "/src/assets/images/produto_branco_1797034262606.jpg",
      "/src/assets/images/produto_rubi_1797034262080.jpg",
    ],
    includedFlavors: ["Ao Leite", "Branco", "Rubi"],
    tags: ["kits", "trio", "10-off"],
  },
  {
    id: "kit-trio-intenso-zero",
    handle: "kit-trio-intenso-zero",
    name: "Trio Intenso & Zero (3 × 250 g)",
    subtitle: "70% Cacau + Preto Zero + Branco Zero · 10% OFF",
    description:
      "70% Cacau e os dois sabores Zero Açúcar & Veganos no mesmo kit. 3 pacotes selados de 250 g (750 g no total) com 10% OFF.",
    packs: 3,
    discountPercent: 10,
    originalPrice: 107.67,
    price: 96.90,
    unitPrice: 32.30,
    image: "/src/assets/images/produto_70_cacau_1797034265321.jpg",
    packagingImage: "/images/croca/sabor-70-cacau.webp",
    gallery: [
      "/src/assets/images/produto_70_cacau_1797034265321.jpg",
      "/src/assets/images/produto_branco_zero_1797034264973.jpg",
      "/images/croca/pov-corte.webp",
      "/images/croca/sabor-70-cacau.webp",
      "/images/croca/sabor-preto-zero.webp",
      "/images/croca/sabor-branco-zero.webp",
    ],
    includedFlavors: ["70% Cacau", "Preto Zero Açúcar & Vegano", "Branco Zero Açúcar & Vegano"],
    tags: ["kits", "trio", "zero", "10-off"],
  },
  {
    id: "kit-presente",
    handle: "kit-presente",
    name: "Kit Presente (3 × 250 g)",
    subtitle: "Rubi + Branco + Limão Siciliano · 10% OFF",
    description:
      "Rubi, Branco e Limão Siciliano para surpreender. Combinação vibrante com 3 pacotes de 250 g (750 g no total) e 10% de desconto.",
    packs: 3,
    discountPercent: 10,
    originalPrice: 107.67,
    price: 96.90,
    unitPrice: 32.30,
    image: "/images/croca/pov-sabores.webp",
    packagingImage: "/images/croca/sabor-rubi.webp",
    gallery: [
      "/images/croca/pov-sabores.webp",
      "/src/assets/images/produto_rubi_1797034262080.jpg",
      "/src/assets/images/produto_limao_1797034263845.jpg",
      "/images/croca/sabor-rubi.webp",
      "/images/croca/sabor-branco.webp",
      "/images/croca/sabor-limao.webp",
    ],
    includedFlavors: ["Rubi", "Branco", "Limão Siciliano"],
    tags: ["kits", "trio", "presente", "10-off"],
  },
  {
    id: "kit-degustacao-7-sabores",
    handle: "kit-degustacao-7-sabores",
    name: "Degustação 7 Sabores (7 × 250 g)",
    subtitle: "1 pacote de cada um dos 7 sabores · 20% OFF",
    description:
      "A experiência completa da linha Crocá: 1 pacote selado de 250 g de cada um dos 7 sabores oficiais (1,75 kg no total) com 20% OFF real — sai por R$ 28,71 por pacote.",
    packs: 7,
    discountPercent: 20,
    originalPrice: 251.23,
    price: 200.98,
    unitPrice: 28.71,
    image: "/images/croca/detalhe-textura.webp",
    packagingImage: "/images/croca/hero-7-sabores.webp",
    gallery: [
      "/images/croca/detalhe-textura.webp",
      "/images/croca/hero-7-sabores.webp",
      "/images/croca/pov-sabores.webp",
      "/images/croca/pov-corte.webp",
    ],
    includedFlavors: [
      "Ao Leite",
      "Branco",
      "Rubi",
      "Limão Siciliano",
      "70% Cacau",
      "Preto Zero Açúcar & Vegano",
      "Branco Zero Açúcar & Vegano",
    ],
    tags: ["kits", "degustacao", "20-off"],
  },
  {
    id: "kit-monte-3",
    handle: "kit-leve-3-voce-escolhe",
    name: "Leve 3, você escolhe (3 × 250 g)",
    subtitle: "Escolha o sabor de cada pacote · 10% OFF",
    description:
      "Monte seu trio personalizado com 3 pacotes selados de 250 g. Você escolhe o sabor de cada pacote (pode repetir) com 10% OFF — R$ 32,30 por pacote.",
    packs: 3,
    discountPercent: 10,
    originalPrice: 107.67,
    price: 96.90,
    unitPrice: 32.30,
    image: "/images/croca/pov-sabores.webp",
    packagingImage: "/images/croca/kit-mix-3-sabores.webp",
    gallery: [
      "/images/croca/pov-sabores.webp",
      "/images/croca/kit-mix-3-sabores.webp",
      "/images/croca/detalhe-textura.webp",
    ],
    customizable: true,
    tags: ["kits", "personalizavel", "10-off"],
  },
  {
    id: "kit-monte-5",
    handle: "kit-leve-5-voce-escolhe",
    name: "Leve 5, você escolhe (5 × 250 g)",
    subtitle: "Escolha o sabor de cada pacote · 15% OFF",
    description:
      "Monte seu kit com 5 pacotes selados de 250 g (1,25 kg no total). Você escolhe o sabor de cada pacote (pode repetir) com 15% OFF — R$ 30,51 por pacote.",
    packs: 5,
    discountPercent: 15,
    originalPrice: 179.45,
    price: 152.53,
    unitPrice: 30.51,
    image: "/images/croca/detalhe-textura.webp",
    packagingImage: "/images/croca/hero-7-sabores.webp",
    gallery: [
      "/images/croca/detalhe-textura.webp",
      "/images/croca/hero-7-sabores.webp",
      "/images/croca/pov-sabores.webp",
    ],
    customizable: true,
    tags: ["kits", "personalizavel", "15-off"],
  },
];

export const FREEZE_DRYING_STEPS = [
  {
    step: "01",
    title: "Congelamento",
    description:
      "O morango inteiro e selecionado é congelado logo após o preparo, preservando toda a sua estrutura natural.",
    image: "/images/croca/take-fruta.webp",
  },
  {
    step: "02",
    title: "Liofilização",
    description:
      "Em baixa pressão e sem cozimento, a água congelada sai da fruta. O morango mantém formato, cor e sabor — e fica leve e crocante.",
    image: "/images/croca/processo-liofilizacao.webp",
  },
  {
    step: "03",
    title: "Drageado",
    description:
      "Cada morango recebe camadas de chocolate até formar a casquinha cremosa que estala na primeira mordida.",
    image: "/images/croca/take-drageas.webp",
  },
  {
    step: "04",
    title: "Pacote selado",
    description:
      "Embalado em pacote stand-up selado de 250 g com validade, tabela nutricional, alergênicos e instruções de conservação no rótulo.",
    image: "/images/croca/hero-7-sabores.webp",
  },
];

export const COMPARISON_ROWS = [
  {
    feature: "Processo",
    croca: "Morango inteiro liofilizado e drageado",
    fresh: "Fruta fresca banhada em chocolate",
  },
  {
    feature: "Textura",
    croca: "Crocante por dentro, cremoso por fora",
    fresh: "Suculento e macio",
  },
  {
    feature: "Conservação",
    croca: "Local fresco e seco (conforme rótulo)",
    fresh: "Sob refrigeração",
  },
  {
    feature: "Validade",
    croca: "Conforme data impressa no rótulo (pacote fechado)",
    fresh: "Curta, por ser fruta fresca perecível",
  },
  {
    feature: "Transporte",
    croca: "Pacote selado prático para levar na bolsa",
    fresh: "Mais sensível a impacto e temperatura",
  },
];

export const CROCA_FAQ = [
  {
    question: "O que é morango liofilizado?",
    answer:
      "É o morango de verdade que passou pela liofilização: a fruta é congelada e a água sai dela em baixa pressão, sem cozinhar. Assim ela mantém o formato, a cor e o sabor, e fica leve e crocante. Depois, cada morango é coberto (drageado) com chocolate.",
  },
  {
    question: "Qual é a diferença entre os sabores?",
    answer:
      "Muda a cobertura. São 7 sabores oficiais: Ao Leite, Branco, Rubi, Limão Siciliano, 70% Cacau, Preto Zero Açúcar & Vegano e Branco Zero Açúcar & Vegano. O morango inteiro crocante por dentro é o mesmo em todos.",
  },
  {
    question: "Quais sabores são zero açúcar e veganos?",
    answer:
      "Somente o Preto Zero Açúcar & Vegano e o Branco Zero Açúcar & Vegano. Os outros 5 sabores levam açúcar na cobertura.",
  },
  {
    question: "Quanto vem em cada pacote?",
    answer:
      "Cada pacote selado tem peso líquido de 250 g, informado conforme o rótulo da embalagem.",
  },
  {
    question: "Qual é a validade e como guardar?",
    answer:
      "A validade e as instruções de conservação constam impressas no rótulo de cada pacote fechado. Guarde em local fresco e seco, longe do sol, e feche bem após abrir para preservar a crocância.",
  },
  {
    question: "Tem glúten, leite ou outros alérgenos?",
    answer:
      "A lista de ingredientes, a tabela nutricional e os avisos de alérgenos estão discriminados no rótulo de cada sabor. Leia antes de consumir, principalmente se você tiver alguma alergia ou restrição alimentar.",
  },
  {
    question: "Em quanto tempo meu pedido chega e quanto custa o frete?",
    answer:
      "Despachamos de São Paulo – SP em até 24 horas úteis após a confirmação do pagamento. Em todo o site e no checkout, você conta com Correios Grátis (Envio Econômico, 11 a 14 dias úteis) para todo o Brasil em qualquer pedido, além das opções pagas Correios SEDEX (9 a 12 dias úteis) e Correios Expresso (6 a 8 dias úteis).",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "Aceitamos Pix (com aprovação na hora) e Cartão de Crédito em até 5x de R$ 7,18 sem juros. O preço é exatamente o mesmo nas duas formas: R$ 35,89 por pacote de 250 g, com desconto progressivo real nos kits.",
  },
  {
    question: "E se eu desistir ou o produto chegar com problema?",
    answer:
      "Você tem direito legal de arrependimento em até 7 dias corridos após o recebimento (art. 49 do CDC) e garantia para defeitos ou avarias. Fale conosco pelo e-mail vendas@croca.shop ou WhatsApp (11) 91578-7024.",
  },
];
