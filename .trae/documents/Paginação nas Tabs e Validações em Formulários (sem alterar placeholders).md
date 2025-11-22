## Escopo
- Implementar paginação nas Tabs da Home e validações/máscaras nos formulários de Perfil e Checkout, sem modificar imagens placeholders.

## Paginação nas Tabs
- Adicionar paginação simples por aba (Dogs, Hambúrgueres, Combos, Bebidas):
  - `pageSize = 12` itens por página.
  - Estado local por aba: `currentPage` e cálculo via `slice`.
  - Controles: “Anterior/Próxima” e indicador “Página X de Y”.
  - Desabilitar botões quando no início/fim.
- Não altera dados nem imagens; apenas controla a visualização.

## Validações e Máscaras (sem libs)
- Perfil:
  - Telefone: validação (10–11 dígitos). Formatação opcional `(XX) XXXXX-XXXX` via util simples.
  - CEP: validação 8 dígitos; formatação `12345-678`.
  - E-mail: validação básica de formato.
- Checkout (Cartão):
  - Número: validação Luhn.
  - Validade: formato `MM/AA` e checagem de mês 01–12 e data futura.
  - CVV: 3–4 dígitos.
- Botão “Confirmar pedido” desabilitado enquanto inválido; mensagens de erro claras abaixo dos campos.
- Pix/Dinheiro: mantém como está; Dinheiro com campo “Troco para” opcional.

## Responsividade e UX
- Manter centralização e simetria já aplicadas.
- Controles de paginação com `w-full` e alinhamento central em mobile.
- Evitar overflow horizontal; textos de erro concisos.

## Entregáveis
- Atualizações em `app/page.tsx` (paginação por aba).
- Utils novas em `lib/` para formatação e Luhn.
- Validações e mensagens em `app/profile/page.tsx` e `app/checkout/page.tsx`.

## Verificação
- Testar em mobile (360–414px): navegação nas Tabs, paginação, validações impedindo envio inválido.
- Confirmar que placeholders continuam iguais.

Posso aplicar agora essas mudanças sem modificar os placeholders?