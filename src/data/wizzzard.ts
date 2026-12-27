// Commercial facts confirmed by the owner and the existing product materials.
// Keep missing checkout information explicit; never manufacture a payment URL.
export const wizzzard = {
  name: "WIZZZARD",
  price: 39.9,
  currency: "BRL",
  priceLabel: "R$ 39,90",
  checkoutUrl: import.meta.env.VITE_WIZZZARD_CHECKOUT_URL as string | undefined,
  supportEmail: "contact@kvnlira.com",
  videoId: "k9DzHMLTNkM",
  copyVideoId: "Z5c3KnCIRT4",
  shortcutImage: "/products/wizzzard/shortcut-hub.png",
  safeAreaImage: "/products/safe-area/panel.png",
};

export const wizzzardFaq = [
  { question: "O que o WIZZZARD faz dentro do Premiere?", answer: "Ele abre uma paleta de busca para encontrar e aplicar efeitos e transições ao clipe selecionado. Você também pode guardar favoritos, acessar o histórico e escolher o atalho de abertura." },
  { question: "Funciona no Windows e no macOS?", answer: "Existem instruções para os dois sistemas. No Windows, a extensão e o auxiliar de atalhos são instalados pelo mesmo executável. No macOS, a extensão é instalada manualmente e o atalho é configurado nos Atalhos de Apps do sistema." },
  { question: "Qual versão do Premiere Pro preciso ter?", answer: "O produto usa extensões CEP. O manifesto técnico declara Premiere Pro 14 ou superior com CEP 9 ou superior, mas essa faixa não significa que todas as versões foram testadas. Confirme sua versão com a KVN antes de comprar." },
  { question: "Como instalo e começo a usar?", answer: "No Windows, feche o Premiere e execute o instalador. Depois, abra Janela > Extensões > KVN Console - Atalhos, escolha a tecla e conclua a configuração. Na versão atual do instalador, os menus ainda aparecem como KVN Console. No Mac, siga a instalação manual da extensão e configure o atalho no sistema." },
  { question: "Preciso de uma chave de ativação?", answer: "A distribuição atual usa instalação da extensão, sem chave de acesso. O acesso é pessoal: você pode instalar nos seus computadores, mas não redistribuir o plugin." },
  { question: "O pagamento é único? Como recebo o produto?", answer: "Sim. O valor é R$ 39,90, em pagamento único, com acesso vitalício e sem mensalidade. A entrega e as orientações de instalação são enviadas por e-mail e WhatsApp, conforme o fluxo de compra da KVN." },
  { question: "O WIZZZARD adiciona efeitos novos ao Premiere?", answer: "Sua função principal é facilitar o acesso aos efeitos e transições disponíveis no Premiere. Ele não precisa de Copy & Pasta ou Safe Area para funcionar." },
  { question: "Como funcionam o suporte e as atualizações?", answer: "Fale com a KVN pelo e-mail contact@kvnlira.com para dúvidas de instalação, compatibilidade e uso. Consulte também as condições de atualização e garantia da versão que você está adquirindo; não há promessa de atualizações futuras ilimitadas nesta oferta." },
  { question: "Preciso comprar o Copy & Pasta ou o Safe Area?", answer: "Não. O WIZZZARD pode ser adquirido e usado sozinho. Copy & Pasta e Safe Area são complementos opcionais: você decide se deseja adicioná-los quando as ofertas adicionais estiverem disponíveis no checkout." },
];
