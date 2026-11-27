# menu-cms

CMS administrativo do cardápio digital. A equipe do restaurante gerencia **categorias, produtos e mesas** e acompanha as **comandas abertas e o status dos pedidos** (inclusive em um quadro Kanban). Consome a API NestJS do projeto `menu-backend`.

## Stack obrigatória

Vite + React + TypeScript · Tailwind CSS · shadcn/ui · Axios · TanStack Query

## Instalação e execução

Pré-requisitos: Node.js 20+ e o `menu-backend` rodando (por padrão em `http://localhost:3000`).

```bash
# 1. Instalar as dependências
npm install

# 2. Configurar a URL da API
cp .env.example .env
# edite o .env e defina VITE_API_URL, ex.: VITE_API_URL=http://localhost:3000

# 3. Executar em modo de desenvolvimento
npm run dev
```

Abra o endereço exibido pelo Vite (ex.: `http://localhost:5173`).

Outros scripts:

| Comando | O que faz |
|---|---|
| `npm run build` | Checagem de tipos (`tsc -b`) e build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | Executa o ESLint |

### Variáveis de ambiente

| Variável | Descrição | Exemplo |
|---|---|---|
| `VITE_API_URL` | URL base da API NestJS (usada pela instância única do Axios em `src/lib/axios.ts`) | `http://localhost:3000` |

## Dependências adicionadas fora da stack obrigatória

| Dependência | Justificativa |
|---|---|
| `react-router-dom` | Roteamento entre as telas sem recarregar a página, item ativo no menu (`NavLink`) e rota com parâmetro (`/comandas/:id`), que continua funcionando ao recarregar com F5 |
| `sonner` | Componente de toast indicado pelo shadcn/ui (`npx shadcn add sonner`). Dá o feedback de sucesso/erro de todas as gravações |
| `@dnd-kit/core` | Arrastar e soltar dos cards no quadro Kanban (bônus). Leve, acessível (teclado e leitor de tela) e sem dependências extras |
| `@base-ui/react` | Primitivos acessíveis (dialog, alert-dialog, select, switch, input, button) sobre os quais os componentes do shadcn/ui são gerados |
| `class-variance-authority` | Define as variantes dos componentes do shadcn/ui (ex.: `variant` e `size` do botão e do badge) |
| `cn` | Função `cn()` para combinar classes Tailwind condicionalmente, usada por todos os componentes de `src/components/ui` |
| `lucide-react` | Biblioteca de ícones padrão do shadcn/ui (menu, ações de editar/excluir, estados de tela) |
| `tw-animate-css` | Animações de abertura/fechamento de diálogos e selects usadas pelos componentes do shadcn/ui |
| `@fontsource-variable/inter`, `@fontsource-variable/roboto-condensed` | Fontes servidas localmente pelo próprio bundle, sem depender de CDN externa |

As demais (`tailwindcss`, `@tailwindcss/vite`, `shadcn`, `@vitejs/plugin-react`, TypeScript, ESLint e tipos) fazem parte da configuração da stack obrigatória.

## Funcionalidades

| Rota | Tela |
|---|---|
| `/comandas` | Comandas abertas (mesa, abertura, total). Somente leitura |
| `/comandas/:id` | Detalhe da comanda: pedidos, itens, subtotais e alteração de status |
| `/kanban` | Quadro com os pedidos das comandas abertas; arrastar o card altera o status na API |
| `/categorias` | Cadastro, edição e exclusão de categorias |
| `/produtos` | Cadastro, edição e exclusão de produtos, com filtro por categoria |
| `/mesas` | Cadastro, edição e exclusão de mesas |

Qualquer outra rota redireciona para `/comandas`.

## Organização do código

```
src/
├── lib/
│   ├── axios.ts             # instância ÚNICA do Axios (baseURL = VITE_API_URL) + mensagem de erro da API
│   ├── format.ts            # formatação de R$ e data
│   └── utils.ts             # reexporta cn()
├── assets/cases/<recurso>/  # um módulo por recurso:
│   ├── dtos/                #   tipos dos dados da API
│   ├── services/            #   chamadas HTTP (devolvem só o data)
│   ├── hooks/               #   useQuery / useMutation (invalidateQueries + toast)
│   └── components/          #   formulários e cards
├── components/
│   ├── ui/                  # componentes gerados pelo shadcn/ui
│   ├── common/              # cabeçalho de página, tabela em card, ações da linha, badge de status,
│   │                        # estados de tela (carregando, erro, vazio) e confirmação de exclusão
│   └── layout/              # header, menu de navegação + <Outlet />
└── pages/                   # uma página por rota
```

Recursos: `categories`, `products`, `spots` (mesas), `guest-checks` (comandas) e `orders` (pedidos).

## Decisões técnicas

1. **Filtro de produtos no front**: uma única query `["products"]` fica em cache; trocar a categoria filtra a lista na hora, sem nova requisição.
2. **Select de status controlado pelo servidor**: o valor exibido é sempre `order.status` vindo da API (sem `useState`). Se a gravação falhar, a invalidação recarrega e o select volta sozinho ao valor gravado.
3. **Query keys hierárquicas**: `["guest-checks", "opened"]` e `["guest-checks", id]`. Invalidar `["guest-checks"]` atualiza a lista e o detalhe de uma vez.
4. **Um único diálogo para criar e editar**: o formulário recebe o registro opcional; com registro, usa a mutation de edição.
5. **Kanban sem estado local**: a coluna de cada card é derivada do status gravado no banco, então após F5 (ou em caso de erro) o card aparece no lugar certo.
