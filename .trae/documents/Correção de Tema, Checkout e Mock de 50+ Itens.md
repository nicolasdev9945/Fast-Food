## Problemas e Objetivos
- Corrigir alternância de tema claro/escuro para refletir visualmente a mudança.
- Implementar fluxo de checkout com coleta de forma de pagamento e confirmação do pedido, incluindo página de status do pedido.
- Criar mocks massivos com pelo menos 50 itens por categoria (dogs, hambúrgueres, combos, bebidas) e 50 molhos.
- Adicionar imagens de produtos (placeholders gerados e/ou remotas) para todos os itens.

## Correção do Tema
- Adicionar bloco `.dark` em `app/globals.css` com tokens HSL próprios para modo escuro (cores de fundo, texto, bordas, etc.).
- Ajustar `ModeToggle` para usar `resolvedTheme` e um estado `mounted`, evitando mismatch de hidratação e alternando corretamente entre `light`, `dark` e `system` se necessário.
- Manter `ThemeProvider` com `attribute="class"` e `defaultTheme="system"`; manter `suppressHydrationWarning` no `html`.

## Checkout e Pagamento
- Criar página `app/checkout/page.tsx` com etapas:
  - Resumo do pedido (itens, subtotal, desconto, total).
  - Formas de pagamento: Pix (chave simulada), Cartão (dados básicos mock: número, validade, CVV), Dinheiro (troco opcional).
  - Uso dos dados de perfil como sugestão de endereço (se preenchidos), com possibilidade de editar.
  - Botão “Confirmar” que gera `orderId`, salva pedido em `localStorage` e redireciona.
- Criar página `app/order/[id]/page.tsx` exibindo status do pedido: "Recebido" → "Em preparo" → "Pronto" (mock com progresso simulado).
- Alterar botão “Finalizar pedido” do carrinho para navegar a `/checkout`.

## Mock de 50+ Itens
- Criar `lib/mock.ts` com função geradora para produzir arrays de produtos por categoria (dogs, hambúrgueres, combos, bebidas) com 50 itens cada, variando nome, descrição e preço.
- Atualizar `lib/products.ts` para consumir o gerador e exportar lista consolidada.
- Criar `lib/sauces.ts` com 50 molhos, com nomes e descrições variadas.

## Imagens dos Produtos
- Usar URLs remotas determinísticas (ex.: `https://picsum.photos/seed/<id>/800/600` ou `https://images.unsplash.com/...`) para cada item.
- Atualizar `next.config.ts` para permitir domínios remotos (`picsum.photos`, `images.unsplash.com`).
- Manter os SVG locais como fallback para exemplos iniciais; novos itens utilizarão remotos.

## Performance e UX
- Manter Tabs para categorias e evitar renderização cruzada.
- Carregar imagens responsivamente com `next/image` e `sizes`; considerar limitar grid a 12 por página com paginação leve (se necessário, adiciono paginação).
- Acessibilidade: labels, `focus-visible`, textos auxiliares.

## Verificação
- Testar alternância de tema e confirmar mudança visual em tempo real.
- Testar checkout: seleção de pagamento, confirmação, criação de pedido e página de status.
- Validar renderização de 50+ itens em cada Tab e carregamento de imagens.

## Entregáveis
- Correção de tema (`globals.css`, `mode-toggle.tsx`).
- Checkout (`app/checkout/page.tsx`), status de pedido (`app/order/[id]/page.tsx`) e integração com carrinho.
- Mocks massivos (`lib/mock.ts`, `lib/products.ts` atualizado), `lib/sauces.ts` com 50 itens.
- Configuração de imagens remotas (`next.config.ts`).

Confirma que posso aplicar esse plano? Após confirmar, implemento tudo e deixo funcionando com tema corrigido, checkout e catálogo completo com imagens.