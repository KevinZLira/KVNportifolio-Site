# WIZZZARD — página de vendas

Página canônica: `/plugins/wizzzard`. As rotas antigas de plugins redirecionam para ela preservando a query string. O portfólio continua nas rotas existentes.

## Oferta e materiais

- R$ 39,90, pagamento único e acesso vitalício, conforme confirmação do proprietário.
- WIZZZARD é a apresentação comercial do plugin identificado como KVN Console nos materiais atuais. A página explica essa diferença nos menus e no vídeo.
- Demonstração fornecida pelo proprietário: https://youtu.be/k9DzHMLTNkM . Copy & Pasta: https://youtu.be/Z5c3KnCIRT4 . Os players só carregam após interação.
- Hub de atalhos: captura original do projeto Wizzzard. Safe Area: captura real do painel do projeto Margem de seguranca.
- Busca, favoritos, histórico e configuração de atalhos conferidos no código e README dos produtos. A faixa Premiere 14+/CEP 9+ é declarada no manifesto; não é apresentada como certificação de todas as versões.
- Sem avaliações fictícias, descontos inventados ou contadores. A evidência é a gravação real de uso.

## Integração comercial pendente

O repositório anterior não continha URL de pagamento, apenas contato por e-mail. A página mantém esse caminho, com indicação visível. Para ligar o pagamento, definir `VITE_WIZZZARD_CHECKOUT_URL` com o checkout HTTPS real no ambiente de build da Vercel e publicar novamente. Não inserir credenciais: essa variável é pública no frontend.

Na plataforma de pagamento existente, configurar WIZZZARD por R$ 39,90 como produto principal. Adicionar Copy & Pasta e Safe Area como order bumps opcionais, desmarcados inicialmente, com imagem, nome, benefício, preço adicional confirmado e checkbox. Os preços dos adicionais ainda precisam ser confirmados. O site não cria um checkout paralelo nem modifica o carrinho do provedor.

## Rastreamento

Parâmetros `utm_*`, `fbclid`, `gclid`, `ttclid`, `src` e `sck` são retidos na sessão e encaminhados ao checkout sem sobrescrever parâmetros já configurados nele. Com armazenamento indisponível, a query atual continua funcionando.

Eventos `kvn_product_view`, `kvn_demo_open` e `kvn_checkout_click` são enviados ao dataLayer existente, quando presente, e como CustomEvent `kvn:analytics`. Pixel existente recebe ViewContent ou eventos customizados. Não havia Pixel/UTMify instalado no código anterior; não foram inventados IDs nem integrações.

Clique no CTA é interesse, não início de checkout confirmado ou compra. Início de checkout, pagamento, aceitação de order bumps, ticket médio e receita por visitante dependem dos eventos confirmados da plataforma de pagamento e sua integração analítica. Não são simulados pelo frontend.

## Referências de estrutura

Foram consultadas as páginas oficiais de Excalibur, FireCut, AutoPod e o artigo da Nelio indicados no briefing. Princípios aplicados: mostrar software real antes de aprofundar a oferta; separar benefício, evidência e compatibilidade; manter uma oferta principal; apresentar complementos depois dela; repetir CTAs em pontos de decisão. Identidade, texto e composição próprios da KVN.
