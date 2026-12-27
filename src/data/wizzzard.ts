// Commercial facts confirmed by the owner and the existing product materials.
// Keep missing checkout information explicit; never manufacture a payment URL.
export const wizzzard = {
  name: "WIZZZARD",
  price: 39.9,
  originalPrice: 97.99,
  currency: "BRL",
  priceLabel: "R$ 39,90",
  checkoutUrl: import.meta.env.VITE_WIZZZARD_CHECKOUT_URL as string | undefined,
  supportEmail: "mrblurryface86@gmail.com",
  orderEmail: "contact@kvnlira.com",
  videoId: "k9DzHMLTNkM",
  copyVideoId: "Z5c3KnCIRT4",
  shortcutImage: "/products/wizzzard/shortcut-hub.png",
  safeAreaImage: "/products/safe-area/panel.png",
};

export const wizzzardFaq = [
  {
    question: "Quais versões do Premiere Pro são compatíveis?",
    answer:
      "O plugin indica Premiere Pro 14 ou superior com CEP 9 ou superior. Nem todas as versões foram testadas. Confirme a sua com a KVN.",
  },
  {
    question: "Funciona no Windows e no Mac?",
    answer:
      "Sim. No Windows, o instalador inclui o auxiliar de atalhos. No macOS, você configura o atalho nos Atalhos de Apps.",
  },
  {
    question: "Como recebo o WIZZZARD?",
    answer:
      "Você recebe os arquivos e o guia de instalação por e-mail.",
  },
  {
    question: "Como faço a instalação?",
    answer:
      "Feche o Premiere. No Windows, execute o instalador. No Mac, siga o guia de instalação manual. Reabra o Premiere e configure seu atalho.",
  },
  {
    question: "Existe mensalidade?",
    answer: "Não. Você paga R$ 39,90 uma única vez e tem acesso vitalício.",
  },
  {
    question: "Posso instalar em mais de um computador?",
    answer:
      "Sim. A licença é pessoal e vale para os seus computadores, sem chave de ativação.",
  },
  {
    question: "As atualizações estão incluídas?",
    answer:
      "Consulte a KVN antes da compra para confirmar quais atualizações estão incluídas na sua licença.",
  },
  {
    question: "Onde consigo suporte?",
    answer:
      `Envie sua dúvida para ${wizzzard.supportEmail} com a versão do Premiere e o sistema que você usa.`,
  },
  {
    question: "Preciso do Copy & Pasta ou do Safe Area?",
    answer: "Não. Ambos são opcionais e o WIZZZARD funciona sozinho.",
  },
];
