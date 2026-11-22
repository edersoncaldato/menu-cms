# menu-cms

CMS administrativo do cardápio digital. A equipe do restaurante gerencia **categorias, produtos e mesas** e acompanha as **comandas abertas e o status dos pedidos** (inclusive em um quadro Kanban). Consome a API NestJS do projeto `menu-backend`.

## Stack

Vite + React + TypeScript · Tailwind CSS · shadcn/ui · Axios · TanStack Query

## Como rodar

Pré-requisito: o `menu-backend` rodando (por padrão em `http://localhost:3000`).

```bash
npm install
cp .env.example .env   # ajuste VITE_API_URL se a API estiver em outro endereço
npm run dev
```

Abra o endereço exibido pelo Vite (ex.: `http://localhost:5173`).

### Variáveis de ambiente

| Variável | Descrição | Exemplo |
|---|---|---|
| `VITE_API_URL` | URL base da API NestJS (usada pela instância única do Axios em `src/lib/axios.ts`) | `http://localhost:3000` |

## Funcionalidades

| Rota | Tela |
|---|---|
| `/comandas` | Comandas abertas (mesa, abertura, total). Somente leitura |
| `/comandas/:id` | Detalhe da comanda: pedidos, itens, subtotais e alteração de status |
| `/kanban` | Quadro com os pedidos das comandas abertas; arrastar o card altera o status na API |
| `/categorias` | Cadastro, edição e exclusão de categorias |
| `/produtos` | Cadastro, edição e exclusão de produtos, com filtro por categoria |
| `/mesas` | Cadastro, edição e exclusão de mesas |

## Organização do código

```
src/
├── lib/
│   ├── axios.ts             # instância ÚNICA do Axios (baseURL = VITE_API_URL) + mensagem de erro da API
│   └── format.ts            # formatação de R$ e data
├── assets/cases/<recurso>/  # mesma organização do menu-frontend, um módulo por recurso:
│   ├── dtos/                #   tipos dos dados da API
│   ├── services/            #   chamadas HTTP (devolvem só o data)
│   ├── hooks/               #   useQuery / useMutation (invalidateQueries + toast)
│   └── components/          #   formulários e cards (em categorias a pasta é `componets/`, como no menu-frontend)
├── components/
│   ├── ui/                  # componentes gerados pelo shadcn/ui
│   ├── common/              # estados de tela (carregando, erro, vazio), confirmação de exclusão
│   └── layout/              # menu lateral + <Outlet />
└── pages/                   # uma página por rota (com a tabela da listagem)
```

Recursos: `categories`, `products`, `spots` (mesas), `guest-checks` (comandas) e `orders` (pedidos).

## Dependências adicionais

Dependências fora da stack básica (Vite, React, Tailwind, shadcn/ui, Axios e TanStack Query), com justificativa:

| Dependência | Justificativa |
|---|---|
| `react-router-dom` | Navegação entre as telas sem recarregar a página, item ativo no menu (`NavLink`) e rota com parâmetro (`/comandas/:id`), que funciona ao recarregar com F5 |
| `sonner` | Componente de toast oficial do shadcn/ui (`npx shadcn add sonner`). Usado no feedback de sucesso/erro de toda gravação |
| `@dnd-kit/core` | Arrastar e soltar do bônus Kanban. Leve, acessível e sem dependências extras |
| `@base-ui/react`, `class-variance-authority`, `cn`, `lucide-react`, `tw-animate-css`, `@fontsource-variable/*` | Instaladas pelo próprio shadcn/ui (primitivos dos componentes, variantes, ícones, animações e fontes), igual ao menu-frontend |

## Decisões técnicas

1. **Filtro de produtos no front**: uma única query `["products"]` fica em cache; trocar a categoria filtra a lista na hora, sem nova requisição.
2. **Select de status controlado pelo servidor**: o valor exibido é sempre `order.status` vindo da API (sem `useState`). Se a gravação falhar, a invalidação recarrega e o select volta sozinho ao valor gravado.
3. **Query keys hierárquicas**: `["guest-checks", "opened"]` e `["guest-checks", id]`. Invalidar `["guest-checks"]` atualiza a lista e o detalhe de uma vez.
4. **Um único diálogo para criar e editar**: o formulário recebe o registro opcional; com registro, usa a mutation de edição.
5. **Kanban sem estado local**: a coluna de cada card é derivada do status gravado no banco, então após F5 (ou em caso de erro) o card aparece no lugar certo.
