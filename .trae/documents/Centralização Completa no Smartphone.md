## Objetivo
- Deixar todo o conteúdo mais centralizado e confortável em telas de smartphone, mantendo simetria nas laterais.

## Ajustes Propostos
- Tabs e títulos:
  - Centralizar a barra de Tabs e os rótulos com alinhamento horizontal centrado.
  - Centralizar os títulos principais das páginas (Home, Carrinho, Checkout, Perfil).
- Grids e cards:
  - Manter `justify-items-center` nas grids e `w-full max-w-md mx-auto` nos cards.
  - Garantir espaçamento uniforme com `gap-4 sm:gap-6`.
- Páginas de formulário e resumo:
  - Manter wrappers centrados (`mx-auto max-w-screen-sm px-4`) e centralizar títulos.
  - Em mobile, garantir que blocos de resumo/total fiquem centrados (`max-w-md mx-auto`).
- Navbar (ajuste leve):
  - Em telas muito pequenas, centralizar o conteúdo do menu mantendo os elementos acessíveis, sem perder o indicador do carrinho.

## Arquivos a Alterar
- `components/ui/tabs.tsx`: tornar `TabsList` centrado (`w-full justify-center`).
- `app/page.tsx`: centralizar `<h1>` e aplicar `justify-items-center` nas grids (já aplicado, apenas reforçar títulos).
- `app/cart/page.tsx`: centralizar `<h1>` e caixas de resumo com `max-w-md mx-auto`.
- `app/checkout/page.tsx`: centralizar `<h1>` e blocos; manter `max-w-screen-sm`.
- `app/profile/page.tsx`: centralizar `<h1>`.
- `components/nav.tsx`: em mobile, alinhar conteúdo com `justify-center` sem quebrar layout.

## Verificação
- Testar em 360/390/414px: Home (Tabs e cards), Carrinho, Checkout, Perfil.
- Validar que desktop permanece com `max-w-screen-lg` e espaçamentos adequados.

Posso aplicar esses ajustes agora para centralizar completamente o site no smartphone?