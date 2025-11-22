## Status Atual
- Imagens temáticas aplicadas por categoria usando Unsplash.
- Tema claro/escuro corrigido e alternável na Navbar.
- Checkout com pagamento (Pix, Cartão, Dinheiro) e página de status do pedido.
- Tabs com catálogo grande (atualmente 50/categoria) e molhos gerados.
- Responsividade já presente: grids `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, formulários `md:grid-cols-2`, imagens com `sizes`.

## O que vou mudar agora
- Reduzir para 20 itens por categoria (dogs, hambúrgueres, combos, bebidas) com nomes curados.
- Reduzir molhos para 20 itens consistentes com descrições curtas.
- Trocar geração automática por listas fixas (pack consistente) com imagens em temas específicos por categoria.
- Revisar responsividade mobile:
  - Confirmar grid em 1 coluna small, 2 em `sm`, 3 em `lg`.
  - Ajustar `sizes` de `next/image` para otimizar em telas pequenas.
  - Verificar Navbar/Perfil/Checkout em larguras de 360–414px.

## Arquivos a alterar
- `lib/products.ts`: substituir gerador por listas fixas de 20 itens/categoria com URLs de imagem temáticas (lista estável).
- `lib/sauces.ts`: lista de 20 molhos curados.
- `components/product-card.tsx`: manter `next/image` e ajustar `sizes` se necessário.
- `app/page.tsx`: confirmar grid e `sizes` apropriados.

## Verificação
- Navegar por todas as Tabs em mobile e desktop; conferir imagens e layout.
- Adicionar itens ao carrinho e percorrer checkout em mobile.

Posso aplicar essas mudanças agora para entregar o catálogo de 20 itens por categoria com pack consistente e responsividade checada?