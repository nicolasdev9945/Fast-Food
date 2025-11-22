## Visão Geral
- Adicionar alternância de tema (claro/escuro) com suporte a sistema.
- Incluir imagens nos produtos (dogs, hambúrgueres, combos e bebidas).
- Reorganizar a página inicial com Tabs (shadcn style) para categorias: Dogs, Hambúrgueres, Combos, Bebidas e Molhos.
- Criar página de Perfil do Usuário com formulário para nome, e‑mail, telefone e endereço.

## Dependências
- Instalar `next-themes` para gerenciamento de tema.
- Instalar `@radix-ui/react-tabs` (base para Tabs do shadcn).

## Tema Claro/Escuro
- Criar `ThemeProvider` usando `next-themes` e envolver em `app/layout.tsx`.
- Implementar `components/mode-toggle.tsx` com ícones `sun`/`moon` usando `lucide-react` e estilo shadcn.
- Ajustar `tailwind.config.ts` (já com `darkMode: 'class'`) e garantir tokens CSS em `globals.css` funcionem nos dois temas.
- Incluir botão de alternância de tema na `Nav`.

## Tabs (shadcn style)
- Criar `components/ui/tabs.tsx` exportando `Tabs`, `TabsList`, `TabsTrigger` e `TabsContent` estilizados com Tailwind conforme padrões shadcn.
- Substituir as seções da Home por Tabs: 
  - `dogs`: listar produtos categoria dog.
  - `hamburguers`: listar categoria hambúrguer.
  - `combos`: listar categoria combo.
  - `bebidas`: listar categoria bebida.
  - `molhos`: listar apenas lista descritiva de molhos disponíveis.

## Produtos e Imagens
- Expandir `Product` para `{ id, name, description, price, category: 'dog' | 'hamburguer' | 'combo' | 'bebida', image: string }`.
- Atualizar `lib/products.ts` com novos itens de dogs e hambúrgueres, adicionar bebidas e definir `image`.
- Adicionar imagens em `public/images/{dogs|hamburguers|combos|bebidas}/...` com nomes legíveis.
- Atualizar `components/product-card.tsx` para usar `next/image` exibindo a imagem no topo do card.

## Molhos
- Criar `lib/sauces.ts` com array de molhos (ex.: maionese especial, barbecue, cheddar, alho, pimenta, ervas).
- Renderizar lista com descrição breve na Tab `molhos`.

## Perfil do Usuário
- Criar `app/profile/page.tsx` (client component) com formulário:
  - Campos: nome, e‑mail, telefone, endereço (rua, número, complemento, bairro, cidade, estado, CEP).
  - Botões: salvar e limpar.
  - Persistência simples em `localStorage` (chave `site-lanche-user`) e feedback visual.
- Adicionar link/ícone de perfil na `Nav`.

## Navegação e UX
- Manter carrinho e indicador de quantidade na `Nav`.
- Layout responsivo: grid de cards e Tabs fluidos.
- Foco e acessibilidade: `label` associado, estados `focus-visible`, textos auxiliares.

## Verificação
- Validar alternância de tema, navegação entre Tabs e renderização de imagens.
- Testar formulário de perfil: preencher, salvar (persistir), editar e limpar.
- Confirmar carrinho continua funcional com novas categorias.

## Entregáveis
- Componentes: `ThemeProvider`, `ModeToggle`, `ui/tabs`.
- Páginas: Home com Tabs, Perfil com formulário.
- Dados: `lib/products.ts` atualizado e `lib/sauces.ts` criado.
- Assets: estrutura `public/images/...` com imagens correspondentes.

Confirma a execução desse plano? Após a confirmação, aplico todas as alterações, adiciono imagens de exemplo e deixo tudo rodando com o tema alternável, Tabs e Perfil do Usuário funcionando.