# Documentação Técnica - Q-Peca Frontend

Esta documentação detalha as decisões arquiteturais, fluxos de dados e padrões de design utilizados no desenvolvimento do frontend do Q-Peca.

## 🎨 Design System

O projeto utiliza um design system customizado definido em `src/index.css` e integrado ao **Tailwind CSS 4**.

- **Cores Primárias**:
  - `bg-primary`: `#f8fafc` (Off-White)
  - `accent-color`: `#f97316` (Orange 500)
  - `text-primary`: `#0f172a` (Slate 900)
- **Tipografia**: Utiliza a fonte **Inter** para maior legibilidade e um ar moderno.

## 🔐 Fluxo de Autenticação

A autenticação é gerenciada pelo `authService.ts` (`src/services/auth.ts`).

1. **Login**: O usuário envia credenciais para o endpoint `/sessions`.
2. **Armazenamento**: O token JWT e os dados básicos do usuário são salvos no `localStorage`.
3. **Persistência**: Ao carregar a aplicação, o `authService` configura o header `Authorization: Bearer <token>` em todas as requisições Axios automaticamente.
4. **Estado**: O `Header.tsx` monitora o estado de autenticação para exibir condicionalmente o botão "Entrar" ou o "Perfil/Logout".

## 🛣️ Roteamento

Utilizamos o **React Router** para gerenciar as seguintes rotas:

| Rota | Descrição |
| :--- | :--- |
| `/` | Página inicial com busca de peças. |
| `/login` | Formulário de autenticação. |
| `/categories` | Listagem visual de categorias de produtos. |
| `/about` | Página institucional sobre a empresa. |

## 📡 Integração com API

Configuração centralizada em `src/services/api.ts`.
- **Base URL**: `http://localhost:3333`
- **Timeout**: Padrão do Axios.
- **Interceptors**: Podem ser adicionados para tratamento global de erros (401, 500).

## 🧩 Componentes Principais

- **Header**: Gerencia a navegação e o estado de exibição do usuário.
- **PartCard**: Componente responsável por renderizar os dados de cada peça, incluindo preço e aplicações.
- **Banner**: Seção de destaques e promoções na Home.

## 🛠️ Scripts Disponíveis

- `yarn dev`: Inicia o ambiente de desenvolvimento.
- `yarn build`: Gera a versão otimizada para produção.
- `yarn lint`: Executa a verificação estática do código.

---
Última atualização: 18 de Fevereiro de 2026.
