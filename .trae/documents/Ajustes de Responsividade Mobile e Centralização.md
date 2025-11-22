## Objetivo
- Corrigir diferenças nas laterais em smartphone e deixar o layout mais centralizado e confortável para telas pequenas.

## Mudanças Propostas
- Padronizar o espaçamento horizontal no header e conteúdo principal com `px-4 sm:px-6 lg:px-8`.
- Substituir `container` global por wrappers controlados (`mx-auto max-w-screen-lg`) para previsibilidade em mobile.
- Ajustar grids para centralização e melhor preenchimento:
  - Adicionar `justify-items-center` nas grids de cards em mobile.
  - Manter `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.
- Garantir largura confortável dos cards em mobile:
  - `w-full max-w-md mx-auto` nos `ProductCard`.
- Revisar páginas de formulário (perfil/checkout) para centralização:
  - `mx-auto max-w-screen-sm px-4` no wrapper principal.

## Arquivos a Alterar
- `app/layout.tsx`:
  - Header: trocar `className="container ..."` por `className="mx-auto max-w-screen-lg px-4 sm:px-6 lg:px-8 ..."`.
  - Main: trocar `className="container py-8"` por `className="mx-auto max-w-screen-lg px-4 sm:px-6 lg:px-8 py-8"`.
- `components/product-card.tsx`:
  - Envolver o card com `className="w-full max-w-md mx-auto"` para mobile.
- `app/page.tsx`:
  - Grids: adicionar `justify-items-center` e `gap-4 sm:gap-6`.
- `app/cart/page.tsx`, `app/checkout/page.tsx`, `app/profile/page.tsx`:
  - Wrappers: `className="mx-auto max-w-screen-sm px-4 sm:px-6"` e ajustar gaps.

## Verificação
- Testar em larguras 360–414px:
  - Navbar: itens alinhados e sem cortes nas bordas.
  - Home: cards centralizados e com espaçamento uniforme.
  - Perfil/Checkout: campos empilhados, leitura agradável.
- Validar que desktop permanece com `max-w-screen-lg` e padding maiores.

## Resultado Esperado
- Laterais simétricas em mobile, conteúdo centralizado e legível.
- Experiência fluida em telas pequenas sem overflow ou margens desalinhadas.

Posso aplicar essas alterações para ajustar a responsividade e centralização no celular?