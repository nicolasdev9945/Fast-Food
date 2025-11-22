## Objetivo
- Reduzir o catálogo de 50 para 20 itens por categoria (dogs, hambúrgueres, combos, bebidas) e 20 molhos.
- Selecionar um pack de itens/imagens mais consistente e temático para cada categoria.
- Revisar e garantir responsividade para celular, mantendo UX fluida e legível.

## Alterações de Dados
- Substituir o gerador aleatório em `lib/products.ts` por listas curadas com 20 itens por categoria:
  - Hambúrgueres (ex.: Cheeseburger Clássico, Duplo Cheddar, Bacon Supreme, Frango Crocante, Veggie, etc.)
  - Dogs (ex.: Dog Tradicional, Dog Bacon, Dog Cheddar, Dog Paulista, Dog Barbecue, etc.)
  - Combos (ex.: Combo Cheeseburger, Combo Bacon, Combo Família, Combo Frango, etc.)
  - Bebidas (ex.: Refrigerante Lata Cola, Guaraná, Laranja, Água, Suco de Uva, etc.)
- Reduzir `lib/sauces.ts` para 20 molhos com nomes/descrições consistentes.

## Imagens Temáticas Consistentes
- Usar imagens remotas de temática adequada:
  - Hambúrgueres: `https://source.unsplash.com/800x600/?burger`
  - Dogs: `https://source.unsplash.com/800x600/?hot-dog`
  - Combos: `https://source.unsplash.com/800x600/?burger,fries,drink`
  - Bebidas: `https://source.unsplash.com/800x600/?soda,soft-drink`
- Amarrar variações pelo parâmetro `&sig=<n>` para diversidade mantendo o tema.
- (Opcional, se preferir ainda mais consistência) usar IDs fixos do Unsplash por categoria (listas de 20 URLs estáveis). Posso aplicar esse modelo.

## Responsividade Móvel
- Revisar grids de cards para garantir:
  - 1 coluna em mobile (`grid-cols-1`), 2 em `sm`, 3 em `lg`.
  - `sizes` do `next/image` ajustado para reduzir downloads em telas pequenas.
- Navbar e botões:
  - Garantir espaçamento/empilhamento adequado em telas pequenas.
- Formulários (checkout/perfil):
  - Campos empilhados no mobile, `md:grid-cols-2` apenas em telas médias.
- Testes visuais em breakpoints comuns: 360px, 390px, 414px, 768px.

## Performance e UX
- Lazy-load padrão do `next/image` com `sizes` otimizados (ex.: `(min-width: 768px) 33vw, 100vw`).
- Manter conteúdo legível, toque confortável (altura mínima dos botões, áreas clicáveis).

## Verificação
- Auditar a Home: tabs e cards renderizando com 20 itens/categoria.
- Conferir imagens carregando corretamente (temáticas e consistentes).
- Validar carrinho, checkout e perfil em mobile (legibilidade e fluxo).

## Entregáveis
- `lib/products.ts` com 20 itens por categoria e imagens temáticas.
- `lib/sauces.ts` com 20 molhos.
- Ajustes finos de responsividade (grids, imagens, navbar, formulários).

Posso aplicar este plano agora? Se preferir máxima consistência de imagens, posso usar uma lista fixa de 20 URLs do Unsplash por categoria ao invés de busca por palavra-chave.