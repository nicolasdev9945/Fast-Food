## Objetivo
Deixar o site mais bonito, moderno e com micro‑animações elegantes, mantendo performance e responsividade.

## Direção de Design
- Paleta: refinar tokens de cor (claro/escuro) com contraste suave.
- Tipografia: hierarquia clara em títulos/subtítulos e texto auxiliar.
- Espaços: ritmo consistente (4/8/12/16px), cards arejados.

## Animações e Micro‑interações (CSS/Tailwind)
- Navbar: sombra sutil ao rolar, hover com transições.
- Tabs: transição suave (fade/slide) ao trocar abas.
- Cards de produto:
  - Hover: leve elevação (`shadow-lg`), borda/anel (`ring-1`) e zoom da imagem com `scale-105`.
  - Ao clicar “Adicionar”: feedback visual (breve pulso no botão) e atualização do badge do carrinho com animação.
- Botões: transições de cor/escala (`transition`, `duration-200`, `active:scale-95`).
- Cupom/inputs: foco com `ring` e suave transição.

## Componentes Visuais
- Hero simples na Home (acima das Tabs): título, subtítulo e CTA com fundo gradiente leve.
- Chips/Badges de categoria e preço nos cards.
- Skeleton loading para imagens em cards (gradiente animado) quando aplicável.

## Implementação Técnica (sem novas libs)
- Tailwind: usar utilitários de `transition`, `transform`, `shadow`, `ring`, `opacity`, `translate`, `scale`.
- Criar classes utilitárias:
  - `.hover-card`: agrega `transition-shadow`, `hover:shadow-lg`, `hover:ring-1`, `hover:ring-primary/30`.
  - `.img-zoom`: contêiner com `overflow-hidden`; imagem com `transition-transform` + `group-hover:scale-105`.
- Tabs: envolver conteúdo com wrapper que aplica `opacity-0 → opacity-100` e `translate-y-1 → 0` ao trocar aba.
- Navbar: `sticky top-0` com `backdrop-blur` leve e `shadow` ao scroll.
- Hero: seção com gradiente `bg-gradient-to-r` + ícones `lucide-react` de apoio.

## Páginas
- Home: hero + Tabs com animação; cards com badges e hover.
- Carrinho: cartões de item com hover suave e controles com animação de clique.
- Checkout/Perfil: inputs com foco e transição, layout mais polido.

## Verificação
- Testar micro‑animações no mobile e desktop (fluidez sem travas).
- Garantir acessibilidade: foco visível, contraste e sem movimento excessivo.

## Entregáveis
- Ajustes em `globals.css` (classes utilitárias leves).
- Atualizações em `components/product-card.tsx`, `components/ui/tabs.tsx`, `components/nav.tsx` e páginas `app/page.tsx`, `app/cart/page.tsx`, `app/checkout/page.tsx`, `app/profile/page.tsx`.

Posso aplicar essas melhorias visuais e animações agora (sem incluir novas bibliotecas e mantendo os placeholders)?